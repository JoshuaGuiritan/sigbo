import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

const themeColors = {
  light: "#ffffff",
  dark: "#0c1c2e",
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const active = mounted && theme === "dark" ? "dark" : "light"

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[active])
  }, [active])

  return (
    <div className="flex shrink-0 rounded-lg bg-muted p-0.5" role="group" aria-label="Color theme">
      {(["light", "dark"] as const).map((value) => (
        <Button
          key={value}
          type="button"
          variant="ghost"
          className={cn(
            "h-11 min-h-11 px-3 capitalize",
            active === value && "bg-background text-foreground shadow-sm",
          )}
          aria-pressed={active === value}
          onClick={() => setTheme(value)}
        >
          {value}
        </Button>
      ))}
    </div>
  )
}
