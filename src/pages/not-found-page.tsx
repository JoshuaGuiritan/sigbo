import { Link } from "react-router"
import { Button } from "@/components/ui/button"

export function NotFoundPage() {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-2xl font-semibold tracking-tight">That page is not in Sugbo</h1>
      <p className="text-sm text-muted-foreground">The guide covers money, phrases, places, and practical notes.</p>
      <Button asChild className="h-11 min-h-11 w-fit">
        <Link to="/">Back home</Link>
      </Button>
    </div>
  )
}
