import { cn } from "cn"

const letters = [
  { char: "S", color: "#E6A100" },
  { char: "U", color: "#F15A24" },
  { char: "G", color: "#2574BB" },
  { char: "B", color: "#039482" },
  { char: "O", color: "#067EAB" },
]

export function SugboLogo({
  size = "header",
  className,
}: {
  size?: "header" | "hero"
  className?: string
}) {
  const hero = size === "hero"

  return (
    <span className={cn("inline-flex min-w-0 items-center", className)}>
      <span className={cn("min-w-0", hero && "flex flex-col")}>
        <span
          className={cn(
            "font-logo leading-none font-bold tracking-tight",
            hero ? "text-5xl sm:text-6xl" : "text-[22px]",
          )}
        >
          {letters.map((letter, index) => (
            <span
              key={letter.char}
              className={index % 2 === 1 ? "inline-block translate-y-px" : "inline-block"}
              style={{ color: letter.color }}
            >
              {letter.char}
            </span>
          ))}
        </span>
        {hero ? (
          <span className="mt-1 text-xs font-semibold tracking-[0.28em] text-primary">CEBU CITY</span>
        ) : null}
      </span>
    </span>
  )
}
