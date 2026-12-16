import { useEffect, useState } from "react"

export type WeatherDay = {
  date: string
  label: string
  code: number
  high: number
  low: number
}

export type WeatherReport = {
  temperature: number
  code: number
  condition: string
  days: WeatherDay[]
}

type Forecast = {
  current?: { temperature_2m?: number; weather_code?: number }
  daily?: {
    time?: string[]
    weather_code?: number[]
    temperature_2m_max?: number[]
    temperature_2m_min?: number[]
  }
}

export function weatherLabel(code: number) {
  if (code === 0) return "Clear"
  if (code <= 3) return "Cloudy"
  if (code <= 48) return "Fog"
  if (code <= 57) return "Drizzle"
  if (code <= 67) return "Rain"
  if (code <= 77) return "Showers"
  if (code <= 82) return "Rain showers"
  return "Storms"
}

export function useWeather() {
  const [report, setReport] = useState<WeatherReport | null>(null)
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=10.3157&longitude=123.8854&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FManila&forecast_days=3"

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("Weather unavailable")
        return response.json() as Promise<Forecast>
      })
      .then((body) => {
        if (cancelled) return
        const temperature = body.current?.temperature_2m
        const code = body.current?.weather_code
        const time = body.daily?.time ?? []
        if (typeof temperature !== "number" || typeof code !== "number" || time.length === 0) {
          throw new Error("Weather unavailable")
        }
        const days = time.slice(0, 3).map((date, index) => ({
          date,
          label: new Intl.DateTimeFormat("en", {
            weekday: "short",
            timeZone: "Asia/Manila",
          }).format(new Date(`${date}T12:00:00+08:00`)),
          code: body.daily?.weather_code?.[index] ?? code,
          high: body.daily?.temperature_2m_max?.[index] ?? temperature,
          low: body.daily?.temperature_2m_min?.[index] ?? temperature,
        }))
        setReport({
          temperature,
          code,
          condition: weatherLabel(code),
          days,
        })
        setStatus("ready")
      })
      .catch(() => {
        if (cancelled) return
        setReport(null)
        setStatus("error")
      })

    return () => {
      cancelled = true
    }
  }, [attempt])

  return {
    report,
    status,
    retry: () => setAttempt((value) => value + 1),
  }
}
