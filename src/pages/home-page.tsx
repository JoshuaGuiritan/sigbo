import { useEffect, useState } from "react"
import { Link } from "react-router"
import { ArrowRight, Banknote, Clock, CloudSun, Coins, Languages, Plug, Siren } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CountryFlag, currencyCountry } from "@/components/country-flag"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Skeleton } from "@/components/ui/skeleton"
import { PlaceCard } from "@/components/places/place-card"
import { SugboLogo } from "@/components/sugbo-logo"
import { featuredPlaces } from "@/data/places"
import { currencyName } from "@/data/currencies"
import { pairLabel } from "@/data/phrases"
import { readConvert, readLanguages } from "@/lib/storage"
import { useWeather, weatherLabel } from "@/lib/weather"

const reminders = [
  {
    href: "/guide#money",
    title: "Cash at markets",
    body: "Markets still run on pesos. Cards are for malls.",
    icon: Banknote,
  },
  {
    href: "/guide#phone",
    title: "220V power",
    body: "Plugs are usually Type A, B, or C.",
    icon: Plug,
  },
  {
    href: "/guide#emergency",
    title: "Emergency 911",
    body: "Save the hotel address in English or Filipino.",
    icon: Siren,
  },
]

const manilaTime = new Intl.DateTimeFormat("en-PH", {
  timeZone: "Asia/Manila",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h12",
})

const manilaDateLine = new Intl.DateTimeFormat("en-PH", {
  timeZone: "Asia/Manila",
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
})

function manilaToday(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now)
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value)
  return new Date(value("year"), value("month") - 1, value("day"))
}

function useManilaNow() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return now
}

export function HomePage() {
  const weather = useWeather()
  const convert = readConvert()
  const languages = readLanguages()
  const spots = featuredPlaces()
  const now = useManilaNow()
  const today = manilaToday(now)
  const [month, setMonth] = useState(today)

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <h1>
          <SugboLogo size="hero" />
        </h1>
        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          A pocket guide to Cebu City for the friend who needs the peso price, the phrase, and the pin.
        </p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock className="size-4 text-primary" />
            Philippine time
          </CardTitle>
          <CardDescription>Asia/Manila</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-[14rem_1fr] md:items-center">
          <div>
            <p className="text-4xl font-semibold tracking-tight tabular-nums">{manilaTime.format(now)}</p>
            <p className="mt-1 text-sm text-muted-foreground">{manilaDateLine.format(now)}</p>
          </div>
          <Calendar
            mode="single"
            selected={today}
            today={today}
            month={month}
            onMonthChange={setMonth}
            onSelect={() => undefined}
            className="mx-auto p-0 md:mx-0"
          />
        </CardContent>
      </Card>

      <section aria-label="Cebu City weather">
        {weather.status === "loading" ? (
          <Skeleton className="h-28 w-full rounded-xl" />
        ) : null}
        {weather.status === "error" ? (
          <Card>
            <CardContent className="flex flex-col gap-3">
              <p className="text-sm text-foreground">Weather for Cebu City is unavailable right now.</p>
              <Button type="button" variant="outline" className="h-11 min-h-11 w-fit" onClick={weather.retry}>
                Try again
              </Button>
            </CardContent>
          </Card>
        ) : null}
        {weather.report ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CloudSun className="size-4 text-primary" />
                Cebu City now
              </CardTitle>
              <CardDescription>{weather.report.condition}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-end justify-between gap-3">
                <p className="text-4xl font-semibold tracking-tight">
                  {Math.round(weather.report.temperature)}°
                </p>
                <Badge variant="outline">3-day outlook</Badge>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {weather.report.days.map((day) => (
                  <div key={day.date} className="rounded-lg bg-muted px-2 py-3 text-center">
                    <p className="text-xs font-medium text-muted-foreground">{day.label}</p>
                    <p className="mt-1 text-sm font-semibold">{weatherLabel(day.code)}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {Math.round(day.high)}° / {Math.round(day.low)}°
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : null}
      </section>

      <section className="grid gap-3 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Coins className="size-4 text-primary" />
              Convert money
            </CardTitle>
            <CardDescription className="flex flex-wrap items-center gap-1.5">
              <CountryFlag code={currencyCountry[convert.from] ?? ""} />
              {currencyName(convert.from)}
              <span>to</span>
              <CountryFlag code={currencyCountry[convert.to] ?? ""} />
              {currencyName(convert.to)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="h-11 min-h-11">
              <Link to="/convert">
                Open converter <ArrowRight />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Languages className="size-4 text-primary" />
              Translate a phrase
            </CardTitle>
            <CardDescription>{pairLabel(languages.source, languages.target)}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="h-11 min-h-11">
              <Link to="/translate">
                Open translator <ArrowRight />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="text-lg font-semibold">Top spots</h2>
          <Link to="/places" className="inline-flex min-h-11 items-center text-sm font-medium text-primary">
            All places
          </Link>
        </div>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {spots.map((place) => (
              <CarouselItem key={place.slug} className="md:basis-1/2">
                <PlaceCard place={place} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-3 flex justify-end gap-2">
            <CarouselPrevious className="static size-11 translate-none" />
            <CarouselNext className="static size-11 translate-none" />
          </div>
        </Carousel>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Before you head out</h2>
        <ul className="grid gap-2">
          {reminders.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="flex min-h-11 items-center gap-3 rounded-xl bg-card px-3 py-3 ring-1 ring-foreground/10 hover:bg-muted/60"
                >
                  <Icon className="size-4 shrink-0 text-primary" />
                  <span>
                    <span className="block text-sm font-medium">{item.title}</span>
                    <span className="block text-sm text-muted-foreground">{item.body}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
