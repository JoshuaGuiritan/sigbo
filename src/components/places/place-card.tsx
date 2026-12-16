import { Link } from "react-router"
import { Badge } from "@/components/ui/badge"
import type { Category, Place } from "@/data/places"

const categoryClass: Record<Category, string> = {
  Heritage: "bg-primary text-primary-foreground",
  Viewpoint: "bg-sky/15 text-[#0b5f86]",
  Nature: "bg-teal/15 text-[#02685c]",
  "Food and city": "bg-sun text-sun-foreground",
  "Day trip": "bg-secondary text-foreground",
  Island: "bg-sky/15 text-[#0b5f86]",
}

export function CategoryBadge({ category }: { category: Category }) {
  return (
    <Badge className={categoryClass[category]} variant="secondary">
      {category}
    </Badge>
  )
}

export function PlaceCard({ place }: { place: Place }) {
  return (
    <Link
      to={`/places/${place.slug}`}
      className="flex min-h-11 flex-col gap-3 rounded-xl bg-card p-4 text-left ring-1 ring-foreground/10 transition-colors hover:bg-muted"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-foreground">{place.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{place.area}</p>
        </div>
        <CategoryBadge category={place.category} />
      </div>
      <p className="text-sm leading-6 text-foreground">{place.summary}</p>
    </Link>
  )
}
