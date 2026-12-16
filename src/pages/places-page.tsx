import { useMemo, useState } from "react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { PlaceCard } from "@/components/places/place-card"
import { categories, places, type Category } from "@/data/places"

const fieldClass = "h-11! min-h-11 w-full text-base md:text-base"

export function PlacesPage() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<Category | "All">("All")
  const [open, setOpen] = useState(false)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return places.filter((place) => {
      const matchesCategory = category === "All" || place.category === category
      if (!matchesCategory) return false
      if (!needle) return true
      return [place.name, place.area, place.category, place.summary]
        .join(" ")
        .toLowerCase()
        .includes(needle)
    })
  }, [query, category])

  function choose(next: Category | "All") {
    setCategory(next)
    setOpen(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Places</h1>
        <p className="mt-1 text-sm text-muted-foreground">Search Cebu City and the day trips around it.</p>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium">
        Search
        <Input
          className={fieldClass}
          value={query}
          placeholder="Name, area, or category"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <CategoryButton active={category === "All"} onClick={() => choose("All")}>
          All
        </CategoryButton>
        {categories.map((item) => (
          <CategoryButton key={item} active={category === item} onClick={() => choose(item)}>
            {item}
          </CategoryButton>
        ))}
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button type="button" variant="outline" className="h-11 min-h-11 w-fit md:hidden">
            Categories: {category}
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="max-h-[80svh] rounded-t-2xl pb-[env(safe-area-inset-bottom)]">
          <SheetHeader>
            <SheetTitle>Categories</SheetTitle>
            <SheetDescription>Show one kind of place, or everything.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-2 px-4 pb-4">
            <Button type="button" variant={category === "All" ? "default" : "outline"} className="h-11 min-h-11 justify-start" onClick={() => choose("All")}>
              All
            </Button>
            {categories.map((item) => (
              <Button
                key={item}
                type="button"
                variant={category === item ? "default" : "outline"}
                className="h-11 min-h-11 justify-start"
                onClick={() => choose(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </SheetContent>
      </Sheet>

      {filtered.length === 0 ? (
        <div className="rounded-xl bg-muted p-4 text-sm leading-6">
          No places match “{query.trim() || category}”. Try a spot name, an area like Busay, or a category such as Island.
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((place) => (
            <PlaceCard key={place.slug} place={place} />
          ))}
        </div>
      )}
    </div>
  )
}

function CategoryButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: string
}) {
  return (
    <Button
      type="button"
      variant="outline"
      className={cn(
        "h-11 min-h-11 shrink-0",
        active && "border-primary text-primary hover:bg-accent hover:text-primary",
      )}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}
