import { Landmark, MapPinned, Mountain, TreePalm, Trees, UtensilsCrossed } from "lucide-react"
import { Link } from "react-router"
import { Badge } from "@/components/ui/badge"
import type { Category, Place } from "@/data/places"

const categoryIcons = {
  Heritage: Landmark,
  Viewpoint: Mountain,
  Nature: Trees,
  "Food and city": UtensilsCrossed,
  "Day trip": MapPinned,
  Island: TreePalm,
} as const

export function CategoryIcon({ category, className }: { category: Category; className?: string }) {
  const Icon = categoryIcons[category]
  return <Icon className={className ?? "size-4"} />
}

export function CategoryBadge({ category }: { category: Category }) {
  return <Badge variant="outline">{category}</Badge>
}

export function PlaceCard({ place }: { place: Place }) {
  return (
    <Link
      to={`/places/${place.slug}`}
      className="flex min-h-11 flex-col gap-3 rounded-xl bg-card p-4 text-left ring-1 ring-foreground/10 transition-colors hover:bg-muted/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border bg-background text-primary">
            <CategoryIcon category={place.category} />
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-medium text-foreground">{place.name}</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">{place.area}</p>
          </div>
        </div>
      </div>
      <CategoryBadge category={place.category} />
      <p className="text-sm leading-6 text-muted-foreground">{place.summary}</p>
    </Link>
  )
}
