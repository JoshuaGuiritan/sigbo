import { cn } from "cn"

const flagUrls = import.meta.glob("../assets/flags/*.svg", {
  eager: true,
  import: "default",
}) as Record<string, string>

const flags = Object.fromEntries(
  Object.entries(flagUrls).map(([file, url]) => {
    const code = file.split("/").pop()?.replace(".svg", "").toUpperCase() ?? ""
    return [code, url]
  }),
)

export const currencyCountry: Record<string, string> = {
  PHP: "PH",
  IDR: "ID",
  USD: "US",
  EUR: "EU",
  SGD: "SG",
  MYR: "MY",
  JPY: "JP",
  KRW: "KR",
  AUD: "AU",
  GBP: "GB",
  THB: "TH",
  CNY: "CN",
}

export const languageCountry: Record<string, string> = {
  en: "GB",
  fil: "PH",
  ceb: "PH",
  tl: "PH",
  id: "ID",
  idn: "ID",
}

export function CountryFlag({ code, className }: { code: string; className?: string }) {
  const src = flags[code.toUpperCase()]
  if (!src) return null
  return (
    <img
      src={src}
      alt=""
      className={cn("h-3.5 w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-foreground/10", className)}
    />
  )
}
