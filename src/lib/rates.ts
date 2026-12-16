import { useEffect, useState } from "react"
import { readCachedRate, writeCachedRate, type CachedRate } from "@/lib/storage"

export type Quote = CachedRate & { stale: boolean }

type RateResponse = {
  date?: string
  base?: string
  quote?: string
  rate?: number
}

const inflight = new Map<string, Promise<CachedRate>>()

function pairKey(from: string, to: string) {
  return `${from}:${to}`
}

export async function fetchRate(from: string, to: string): Promise<CachedRate> {
  if (from === to) {
    return {
      from,
      to,
      rate: 1,
      date: new Date().toISOString().slice(0, 10),
      fetchedAt: new Date().toISOString(),
    }
  }

  const key = pairKey(from, to)
  const existing = inflight.get(key)
  if (existing) return existing

  const request = loadRate(from, to).finally(() => {
    inflight.delete(key)
  })
  inflight.set(key, request)
  return request
}

async function loadRate(from: string, to: string): Promise<CachedRate> {
  // frankfurter.app now redirects here. v2 is the current rates endpoint.
  const url = `https://api.frankfurter.dev/v2/rates?base=${encodeURIComponent(from)}&quotes=${encodeURIComponent(to)}`
  const response = await fetch(url)
  if (!response.ok) throw new Error("Rate unavailable")
  const body = (await response.json()) as RateResponse[] | { message?: string }
  const row = Array.isArray(body) ? body.find((item) => item.quote === to) : undefined
  if (!row || typeof row.rate !== "number" || !row.date) {
    throw new Error("Rate unavailable")
  }
  const cached = {
    from,
    to,
    rate: row.rate,
    date: row.date,
    fetchedAt: new Date().toISOString(),
  }
  writeCachedRate(cached)
  return cached
}

export function useRate(from: string, to: string) {
  const [quote, setQuote] = useState<Quote | null>(null)
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    const cached = readCachedRate(from, to)
    if (cached) {
      setQuote({ ...cached, stale: false })
      setStatus("ready")
    } else {
      setQuote(null)
      setStatus("loading")
    }

    fetchRate(from, to)
      .then((fresh) => {
        if (cancelled) return
        setQuote({ ...fresh, stale: false })
        setStatus("ready")
      })
      .catch(() => {
        if (cancelled) return
        const saved = readCachedRate(from, to)
        if (saved) {
          setQuote({ ...saved, stale: true })
          setStatus("ready")
          return
        }
        setQuote(null)
        setStatus("error")
      })

    return () => {
      cancelled = true
    }
  }, [from, to, attempt])

  return {
    quote,
    status,
    retry: () => setAttempt((value) => value + 1),
  }
}

export function formatMoney(amount: number, currency: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "JPY" || currency === "KRW" || currency === "IDR" ? 0 : 2,
  }).format(amount)
}

export function formatWhen(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date)
}
