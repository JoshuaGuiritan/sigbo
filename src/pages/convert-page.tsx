import { useEffect, useMemo, useState } from "react"
import { ArrowLeftRight } from "lucide-react"
import { cn } from "cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { CountryFlag, currencyCountry } from "@/components/country-flag"
import { currencies, currencyName } from "@/data/currencies"
import { formatMoney, formatWhen, useRate } from "@/lib/rates"
import { clampPeople, readConvert, writeConvert, type ConvertPrefs } from "@/lib/storage"

const chips = [100, 500, 1000, 5000]
const fieldClass = "h-11! min-h-11 w-full text-base md:text-base"

function parseAmount(value: string) {
  const amount = Number(value)
  if (!Number.isFinite(amount) || amount < 0) return null
  return amount
}

export function ConvertPage() {
  const saved = readConvert()
  const [prefs, setPrefs] = useState<ConvertPrefs>(saved)
  const quote = useRate(prefs.from, prefs.to)
  const foreign = prefs.from === "PHP" ? prefs.to : prefs.to === "PHP" ? prefs.from : prefs.to
  const splitQuote = useRate("PHP", foreign)

  useEffect(() => {
    writeConvert(prefs)
  }, [prefs])

  const amount = parseAmount(prefs.amount)
  const phpTotal = parseAmount(prefs.phpTotal)
  const people = clampPeople(prefs.people)

  const converted = useMemo(() => {
    if (amount === null || !quote.quote) return null
    const total = amount * quote.quote.rate
    return prefs.perPerson ? total / people : total
  }, [amount, quote.quote, prefs.perPerson, people])

  const perPersonPhp = phpTotal === null ? null : phpTotal / people
  const perPersonForeign =
    perPersonPhp === null || !splitQuote.quote ? null : perPersonPhp * splitQuote.quote.rate

  function update(patch: Partial<ConvertPrefs>) {
    setPrefs((current) => {
      const next = { ...current, ...patch }
      if (next.from === next.to) {
        next.to = current.from === next.from ? current.to : current.from
      }
      if (next.from === next.to) {
        next.to = next.from === "IDR" ? "USD" : "IDR"
      }
      next.people = clampPeople(next.people)
      return next
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Convert</h1>
        <p className="mt-1 text-sm text-muted-foreground">Pesos first. Indonesian rupiah is the default other side.</p>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm font-medium">
            Amount
            <Input
              className={fieldClass}
              inputMode="decimal"
              value={prefs.amount}
              onChange={(event) => update({ amount: event.target.value })}
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <Button
                key={chip}
                type="button"
                variant={prefs.amount === String(chip) ? "default" : "outline"}
                className="h-11 min-h-11"
                onClick={() => update({ amount: String(chip) })}
              >
                {chip.toLocaleString("en")}
              </Button>
            ))}
            <Button
              type="button"
              variant="outline"
              className={cn(
                "h-11 min-h-11",
                prefs.perPerson && "border-primary text-primary hover:bg-accent hover:text-primary",
              )}
              aria-pressed={prefs.perPerson}
              onClick={() => update({ perPerson: !prefs.perPerson })}
            >
              Per person
            </Button>
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-end">
            <CurrencyField
              label="From"
              value={prefs.from}
              onChange={(from) => update({ from })}
            />
            <Button
              type="button"
              variant="outline"
              className="h-11 min-h-11"
              onClick={() => update({ from: prefs.to, to: prefs.from })}
            >
              <ArrowLeftRight />
              Swap
            </Button>
            <CurrencyField label="To" value={prefs.to} onChange={(to) => update({ to })} />
          </div>

          <Separator />

          {quote.status === "loading" && !quote.quote ? <Skeleton className="h-24 w-full" /> : null}
          {quote.status === "error" ? (
            <div className="flex flex-col gap-3">
              <p className="text-sm">The rate service did not respond. Nothing here is an estimate.</p>
              <Button type="button" className="h-11 min-h-11 w-fit" onClick={quote.retry}>
                Try again
              </Button>
            </div>
          ) : null}
          {quote.quote && converted !== null ? (
            <div>
              <p className="text-sm text-muted-foreground">
                {prefs.perPerson ? `Each person, split ${people} ways` : "Converted"}
              </p>
              <p className="mt-1 text-4xl font-semibold tracking-tight">{formatMoney(converted, prefs.to)}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge variant={quote.quote.stale ? "secondary" : "outline"}>
                  {quote.quote.stale ? "Last saved rate" : `Rate from ${quote.quote.date}`}
                </Badge>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button type="button" variant="ghost" className="h-11 min-h-11">
                      Rate details
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>
                        1 {prefs.from} = {quote.quote.rate.toLocaleString("en", { maximumFractionDigits: 6 })} {prefs.to}
                      </DialogTitle>
                      <DialogDescription>
                        Frankfurter rate dated {quote.quote.date}. Saved on this phone{" "}
                        {formatWhen(quote.quote.fetchedAt)}.
                        {quote.quote.stale
                          ? " This is the last saved rate because a new one could not be loaded."
                          : " A fresh rate was loaded for this visit."}
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ) : null}
          {quote.quote && amount === null ? (
            <p className="text-sm">Enter an amount to see the conversion.</p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Split the bill</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm font-medium">
            Total in PHP
            <Input
              className={fieldClass}
              inputMode="decimal"
              value={prefs.phpTotal}
              onChange={(event) => update({ phpTotal: event.target.value })}
            />
          </label>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">People</p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                className="size-11"
                disabled={people <= 2}
                onClick={() => update({ people: people - 1 })}
              >
                −
              </Button>
              <span className="w-8 text-center text-base font-semibold">{people}</span>
              <Button
                type="button"
                variant="outline"
                className="size-11"
                disabled={people >= 12}
                onClick={() => update({ people: people + 1 })}
              >
                +
              </Button>
            </div>
          </div>
          {phpTotal === null ? (
            <p className="text-sm">Enter the peso total to split it.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-muted p-3">
                <p className="text-sm text-muted-foreground">Each person in PHP</p>
                <p className="mt-1 text-2xl font-semibold">{formatMoney(perPersonPhp ?? 0, "PHP")}</p>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <p className="text-sm text-muted-foreground">Each person in {foreign}</p>
                {splitQuote.status === "error" ? (
                  <p className="mt-1 text-sm">No saved peso rate for {currencyName(foreign)}.</p>
                ) : null}
                {splitQuote.status === "loading" && !splitQuote.quote ? <Skeleton className="mt-2 h-8 w-32" /> : null}
                {perPersonForeign !== null ? (
                  <p className="mt-1 text-2xl font-semibold">{formatMoney(perPersonForeign, foreign)}</p>
                ) : null}
                {splitQuote.quote?.stale ? (
                  <Badge className="mt-2" variant="secondary">Last saved rate</Badge>
                ) : null}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function CurrencyField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      {label}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className={fieldClass}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {currencies.map((currency) => (
            <SelectItem key={currency.code} value={currency.code}>
              <span className="flex items-center gap-2">
                <CountryFlag code={currencyCountry[currency.code] ?? ""} />
                <span>
                  {currency.code} · {currency.name}
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  )
}
