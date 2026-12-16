import { Link } from "react-router"
import { ArrowRight, Banknote, Plug, Siren } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Skeleton } from "@/components/ui/skeleton"
import { CategoryBadge } from "@/components/places/place-card"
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

export function HomePage() {
  const weather = useWeather()
  const convert = readConvert()
  const languages = readLanguages()
  const spots = featuredPlaces()

  return (
    <div className="flex flex-col gap-6">
      <section>
        <span className="mb-3 block h-1 w-10 rounded-full bg-sun" />
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Sugbo</h1>
        <p className="mt-2 max-w-xl text-base leading-7 text-muted-foreground">
          A pocket guide to Cebu City for the friend who needs the peso price, the phrase, and the pin.
        </p>
      </section>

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
          <Card className="border-t-4 border-t-sky">
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">Cebu City now</p>
                  <p className="text-4xl font-semibold tracking-tight">
                    {Math.round(weather.report.temperature)}°
                  </p>
                  <p className="text-sm text-foreground">{weather.report.condition}</p>
                </div>
                <Badge variant="secondary">3-day outlook</Badge>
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
        <Link to="/convert" className="rounded-xl bg-primary p-4 text-primary-foreground">
          <p className="text-sm text-primary-foreground/80">Convert money</p>
          <p className="mt-2 text-xl font-semibold">
            {convert.from} to {convert.to}
          </p>
          <p className="mt-1 text-sm text-primary-foreground/80">
            {currencyName(convert.from)} to {currencyName(convert.to)}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
            Open converter <ArrowRight className="size-4" />
          </span>
        </Link>
        <Link to="/translate" className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
          <p className="text-sm text-muted-foreground">Translate a phrase</p>
          <p className="mt-2 text-xl font-semibold text-foreground">
            {pairLabel(languages.source, languages.target)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Phrasebook first. Machine translation second.</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Open translator <ArrowRight className="size-4" />
          </span>
        </Link>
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
                <article className="flex h-full flex-col rounded-xl border border-sun/80 bg-card p-4">
                  <CategoryBadge category={place.category} />
                  <h3 className="mt-3 text-lg font-semibold">{place.name}</h3>
                  <p className="text-sm text-muted-foreground">{place.area}</p>
                  <p className="mt-2 flex-1 text-sm leading-6">{place.summary}</p>
                  <Button asChild className="mt-4 h-11 min-h-11 w-fit">
                    <Link to={`/places/${place.slug}`}>Open place</Link>
                  </Button>
                </article>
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
                  className="flex min-h-11 items-center gap-3 rounded-xl bg-muted px-3 py-3"
                >
                  <Icon className="size-5 shrink-0 text-primary" />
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
