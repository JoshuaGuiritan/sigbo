import { Link, useParams } from "react-router"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { FavoriteButton } from "@/components/places/favorite-button"
import { CategoryBadge, CategoryIcon } from "@/components/places/place-card"
import { getPlace } from "@/data/places"

export function PlacePage() {
  const { slug } = useParams()
  const place = slug ? getPlace(slug) : undefined

  if (!place) {
    return (
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold">That place is not in the guide</h1>
        <Button asChild className="h-11 min-h-11 w-fit">
          <Link to="/places">Back to places</Link>
        </Button>
      </div>
    )
  }

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(place.mapsQuery)}&output=embed`

  return (
    <article className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-md border text-primary">
              <CategoryIcon category={place.category} />
            </span>
            <CategoryBadge category={place.category} />
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">{place.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{place.area}</p>
        </div>
        <FavoriteButton slug={place.slug} name={place.name} />
      </div>
      <p className="text-base leading-7">{place.description}</p>
      <Separator />
      <dl className="grid gap-3 text-sm">
        <div>
          <dt className="font-medium">Good for</dt>
          <dd className="mt-1 text-muted-foreground">{place.suits}</dd>
        </div>
        <div>
          <dt className="font-medium">Hours and fees</dt>
          <dd className="mt-1 text-muted-foreground">{place.hoursNote}</dd>
        </div>
      </dl>
      <iframe
        title={`Map of ${place.name}`}
        src={mapSrc}
        className="h-72 w-full rounded-xl border md:h-96"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <Button asChild variant="outline" className="h-11 min-h-11 w-fit">
        <Link to="/places">All places</Link>
      </Button>
    </article>
  )
}
