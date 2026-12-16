import { Suspense, useEffect } from "react"
import { NavLink, Outlet, useLocation, useParams } from "react-router"
import { BookOpen, Coins, House, Languages, MapPinned } from "lucide-react"
import { cn } from "cn"
import { Skeleton } from "@/components/ui/skeleton"
import { getPlace } from "@/data/places"

const nav = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/convert", label: "Convert", icon: Coins, end: false },
  { to: "/translate", label: "Translate", icon: Languages, end: false },
  { to: "/places", label: "Places", icon: MapPinned, end: false },
  { to: "/guide", label: "Guide", icon: BookOpen, end: false },
]

function pageLabel(pathname: string, slug?: string) {
  if (slug && pathname.startsWith("/places/")) {
    return getPlace(slug)?.name ?? "Place"
  }
  if (pathname === "/") return "Pocket guide"
  if (pathname.startsWith("/convert")) return "Convert"
  if (pathname.startsWith("/translate")) return "Translate"
  if (pathname.startsWith("/places")) return "Places"
  if (pathname.startsWith("/guide")) return "Guide"
  return "Not found"
}

export function AppShell() {
  const { pathname } = useLocation()
  const { slug } = useParams()
  const label = pageLabel(pathname, slug)

  useEffect(() => {
    document.title = label === "Pocket guide" ? "Sugbo" : `${label} · Sugbo`
  }, [label])

  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-3 px-4">
          <NavLink to="/" className="flex min-h-11 items-center gap-2" end>
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
              S
            </span>
            <span className="text-lg font-semibold tracking-tight">Sugbo</span>
          </NavLink>
          <p className="min-w-0 truncate text-sm text-muted-foreground">{label}</p>
        </div>
        <nav className="mx-auto hidden max-w-[1120px] gap-1 px-4 pb-3 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "inline-flex h-11 min-h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground",
                  isActive && "bg-primary text-primary-foreground",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1120px] px-4 pt-5 pb-28 md:pb-8">
        <Suspense fallback={<Skeleton className="h-40 w-full" />}>
          <Outlet />
        </Suspense>
        <p className="mt-10 text-center text-xs leading-5 text-muted-foreground">
          Sugbo is an unofficial city guide and is not affiliated with any airline or the city government.
        </p>
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="Primary"
      >
        <div className="mx-auto grid max-w-[1120px] grid-cols-5">
          {nav.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-11 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium text-muted-foreground",
                    isActive && "text-primary",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={cn("h-1 w-5 rounded-full", isActive ? "bg-sun" : "bg-transparent")} />
                    <Icon className="size-5" />
                    {item.label}
                  </>
                )}
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
