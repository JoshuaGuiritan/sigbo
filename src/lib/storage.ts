import { useEffect, useState } from "react"

const STORAGE_KEY = "sugbo:v1"

export type ConvertPrefs = {
  amount: string
  from: string
  to: string
  people: number
  perPerson: boolean
  phpTotal: string
}

export type LangPrefs = {
  source: string
  target: string
}

export type CachedRate = {
  from: string
  to: string
  rate: number
  date: string
  fetchedAt: string
}

type Store = {
  favorites: string[]
  convert: ConvertPrefs
  languages: LangPrefs
  rates: CachedRate[]
}

const defaultConvert: ConvertPrefs = {
  amount: "1000",
  from: "PHP",
  to: "IDR",
  people: 2,
  perPerson: false,
  phpTotal: "1000",
}

const defaultLanguages: LangPrefs = {
  source: "en",
  target: "id",
}

const defaultStore: Store = {
  favorites: [],
  convert: defaultConvert,
  languages: defaultLanguages,
  rates: [],
}

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined"
}

function readStore(): Store {
  if (!canUseStorage()) return defaultStore
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultStore
    const parsed = JSON.parse(raw) as Partial<Store>
    return {
      favorites: Array.isArray(parsed.favorites)
        ? parsed.favorites.filter((item) => typeof item === "string")
        : [],
      convert: {
        ...defaultConvert,
        ...(parsed.convert ?? {}),
        people: clampPeople(parsed.convert?.people),
      },
      languages: {
        source: parsed.languages?.source || defaultLanguages.source,
        target: parsed.languages?.target || defaultLanguages.target,
      },
      rates: Array.isArray(parsed.rates) ? parsed.rates.filter(isRate) : [],
    }
  } catch {
    return defaultStore
  }
}

function isRate(value: unknown): value is CachedRate {
  if (!value || typeof value !== "object") return false
  const rate = value as Partial<CachedRate>
  return (
    typeof rate.from === "string" &&
    typeof rate.to === "string" &&
    typeof rate.rate === "number" &&
    typeof rate.date === "string" &&
    typeof rate.fetchedAt === "string"
  )
}

function writeStore(store: Store) {
  if (!canUseStorage()) return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

export function clampPeople(value: unknown) {
  const number = typeof value === "number" ? value : Number(value)
  if (!Number.isFinite(number)) return 2
  return Math.min(12, Math.max(2, Math.round(number)))
}

export function readConvert() {
  return readStore().convert
}

export function writeConvert(next: ConvertPrefs) {
  const store = readStore()
  store.convert = { ...next, people: clampPeople(next.people) }
  writeStore(store)
}

export function readLanguages() {
  return readStore().languages
}

export function writeLanguages(next: LangPrefs) {
  const store = readStore()
  store.languages = next
  writeStore(store)
}

export function readCachedRate(from: string, to: string) {
  return readStore().rates.find((rate) => rate.from === from && rate.to === to) ?? null
}

export function writeCachedRate(rate: CachedRate) {
  const store = readStore()
  const rates = [
    rate,
    ...store.rates.filter((item) => !(item.from === rate.from && item.to === rate.to)),
  ].slice(0, 20)
  store.rates = rates
  writeStore(store)
}

const favoriteListeners = new Set<() => void>()

export function readFavorites() {
  return readStore().favorites
}

export function toggleFavorite(slug: string) {
  const store = readStore()
  store.favorites = store.favorites.includes(slug)
    ? store.favorites.filter((item) => item !== slug)
    : [...store.favorites, slug]
  writeStore(store)
  favoriteListeners.forEach((listener) => listener())
  return store.favorites
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => readFavorites())

  useEffect(() => {
    const listener = () => setFavorites(readFavorites())
    favoriteListeners.add(listener)
    return () => {
      favoriteListeners.delete(listener)
    }
  }, [])

  return {
    favorites,
    isFavorite: (slug: string) => favorites.includes(slug),
    toggle: (slug: string) => setFavorites(toggleFavorite(slug)),
  }
}
