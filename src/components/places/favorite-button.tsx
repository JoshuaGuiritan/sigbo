import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useFavorites } from "@/lib/storage"

export function FavoriteButton({ slug, name }: { slug: string; name: string }) {
  const { isFavorite, toggle } = useFavorites()
  const saved = isFavorite(slug)

  return (
    <Button
      type="button"
      variant={saved ? "default" : "outline"}
      className="h-11 min-h-11"
      aria-pressed={saved}
      onClick={() => toggle(slug)}
    >
      <Heart className={saved ? "fill-current" : undefined} />
      {saved ? "Saved" : "Save"}
      <span className="sr-only">{name}</span>
    </Button>
  )
}
