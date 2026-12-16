import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router"
import { Copy, Volume2 } from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"
import { CountryFlag, languageCountry } from "@/components/country-flag"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  languagePairs,
  phraseCategories,
  phrases,
  type Phrase,
  type PhraseCategory,
} from "@/data/phrases"
import { readLanguages, writeLanguages } from "@/lib/storage"
import { translateText } from "@/lib/translate"

const fieldClass = "h-11! min-h-11 w-full text-base md:text-base"

const lines: { key: keyof Pick<Phrase, "en" | "fil" | "ceb" | "idn">; label: string; lang: string; country: string }[] = [
  { key: "en", label: "English", lang: "en", country: "GB" },
  { key: "fil", label: "Filipino", lang: "fil", country: "PH" },
  { key: "ceb", label: "Cebuano", lang: "ceb", country: "PH" },
  { key: "idn", label: "Bahasa Indonesia", lang: "id", country: "ID" },
]

function useVoices() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])

  useEffect(() => {
    if (!("speechSynthesis" in window)) return
    const load = () => setVoices(window.speechSynthesis.getVoices())
    load()
    window.speechSynthesis.addEventListener("voiceschanged", load)
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load)
  }, [])

  return voices
}

function matchVoice(voices: SpeechSynthesisVoice[], lang: string) {
  const prefixes = lang === "fil" ? ["fil", "tl"] : lang === "id" ? ["id"] : lang === "ceb" ? ["ceb"] : ["en"]
  return voices.find((voice) => prefixes.some((prefix) => voice.lang.toLowerCase().startsWith(prefix)))
}

export function TranslatePage() {
  const saved = readLanguages()
  const [params, setParams] = useSearchParams()
  const initialTab = params.get("tab") === "machine" ? "machine" : "book"
  const initialCategory = phraseCategories.find((category) => category === params.get("category")) ?? "Greetings"
  const [tab, setTab] = useState(initialTab)
  const [category, setCategory] = useState<PhraseCategory>(initialCategory)
  const [source, setSource] = useState(saved.source)
  const [target, setTarget] = useState(saved.target)
  const [text, setText] = useState("")
  const [result, setResult] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const voices = useVoices()

  useEffect(() => {
    writeLanguages({ source, target })
  }, [source, target])

  useEffect(() => {
    const nextCategory = phraseCategories.find((item) => item === params.get("category"))
    if (nextCategory) setCategory(nextCategory)
    if (params.get("tab") === "machine") setTab("machine")
    else if (params.get("category")) setTab("book")
  }, [params])

  const visible = useMemo(
    () => phrases.filter((phrase) => phrase.category === category),
    [category],
  )

  const pairValue = `${source}|${target}`
  const knownPair = languagePairs.some((pair) => pair.source === source && pair.target === target)

  function choosePair(value: string) {
    const [nextSource, nextTarget] = value.split("|")
    if (!nextSource || !nextTarget) return
    setSource(nextSource)
    setTarget(nextTarget)
    setResult("")
    setError("")
  }

  async function onTranslate() {
    setPending(true)
    setError("")
    try {
      const translated = await translateText(text, source, target)
      setResult(translated)
    } catch (reason) {
      setResult("")
      setError(reason instanceof Error ? reason.message : "Translation is unavailable right now.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Translate</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The phrasebook is the part to trust. Automatic Cebuano is not offered.
        </p>
      </div>

      <Tabs
        value={tab}
        onValueChange={(value) => {
          setTab(value)
          setParams(value === "machine" ? { tab: "machine" } : { category }, { replace: true })
        }}
      >
        <TabsList className="grid h-11! w-full grid-cols-2">
          <TabsTrigger value="book" className="min-h-11 text-base">
            Phrasebook
          </TabsTrigger>
          <TabsTrigger value="machine" className="min-h-11 text-base">
            Type a phrase
          </TabsTrigger>
        </TabsList>

        <TabsContent value="book" className="mt-4 flex flex-col gap-4">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
            {phraseCategories.map((item) => (
              <Button
                key={item}
                type="button"
                variant="outline"
                className={cn(
                  "h-11 min-h-11 shrink-0",
                  item === category && "border-primary text-primary hover:bg-accent hover:text-primary",
                )}
                onClick={() => {
                  setCategory(item)
                  setParams({ category: item }, { replace: true })
                }}
              >
                {item}
              </Button>
            ))}
          </div>
          <ul className="flex flex-col gap-3">
            {visible.map((phrase) => (
              <li key={phrase.id}>
                <Card>
                  <CardContent className="flex flex-col gap-3">
                    {lines.map((line) => {
                      const value = phrase[line.key]
                      if (!value) return null
                      const voice = matchVoice(voices, line.lang)
                      return (
                        <div key={line.key} className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                              <CountryFlag code={line.country} />
                              {line.label}
                            </p>
                            <p className="text-base leading-6">{value}</p>
                          </div>
                          <div className="flex shrink-0">
                            <Button
                              type="button"
                              variant="ghost"
                              className="size-11"
                              aria-label={`Copy ${line.label}`}
                              onClick={() => {
                                void navigator.clipboard.writeText(value).then(
                                  () => toast.success("Copied"),
                                  () => toast.error("Could not copy"),
                                )
                              }}
                            >
                              <Copy />
                            </Button>
                            {voice ? (
                              <Button
                                type="button"
                                variant="ghost"
                                className="size-11"
                                aria-label={`Speak ${line.label}`}
                                onClick={() => {
                                  const utterance = new SpeechSynthesisUtterance(value)
                                  utterance.voice = voice
                                  utterance.lang = voice.lang
                                  window.speechSynthesis.cancel()
                                  window.speechSynthesis.speak(utterance)
                                }}
                              >
                                <Volume2 />
                              </Button>
                            ) : null}
                          </div>
                        </div>
                      )
                    })}
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </TabsContent>

        <TabsContent value="machine" className="mt-4 flex flex-col gap-4">
          <Card className="bg-muted">
            <CardContent className="text-sm leading-6">
              Machine translation. Check it before you rely on it. Cebuano is not offered here because automatic
              Cebuano is not reliable enough for this app. Use the{" "}
              <Link to="/translate?category=Greetings" className="inline-flex min-h-11 items-center font-medium text-primary">
                phrasebook
              </Link>{" "}
              for Cebuano.
            </CardContent>
          </Card>

          <label className="flex flex-col gap-2 text-sm font-medium">
            Language pair
            <Select value={knownPair ? pairValue : languagePairs[0].source + "|" + languagePairs[0].target} onValueChange={choosePair}>
              <SelectTrigger className={fieldClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languagePairs.map((pair) => (
                  <SelectItem key={`${pair.source}|${pair.target}`} value={`${pair.source}|${pair.target}`}>
                    <span className="flex items-center gap-2">
                      <CountryFlag code={languageCountry[pair.source] ?? ""} />
                      <span aria-hidden="true">→</span>
                      <CountryFlag code={languageCountry[pair.target] ?? ""} />
                      <span>{pair.label}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>

          <Textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Type in the language on the left of the pair."
            className="min-h-32 text-base md:text-base"
          />
          <Button type="button" className="h-11 min-h-11 w-fit" disabled={pending} onClick={() => void onTranslate()}>
            {pending ? "Translating" : "Translate"}
          </Button>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          {result ? (
            <Card>
              <CardContent>
                <p className="text-xs font-medium text-muted-foreground">Translation</p>
                <p className="mt-1 text-lg leading-7">{result}</p>
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>
      </Tabs>
    </div>
  )
}
