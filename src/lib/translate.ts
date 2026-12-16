type MemoryResponse = {
  responseStatus?: number
  responseData?: { translatedText?: string }
}

export async function translateText(text: string, source: string, target: string) {
  const trimmed = text.trim()
  if (!trimmed) throw new Error("Type a phrase first.")
  if (trimmed.length > 500) throw new Error("Keep the phrase under 500 characters.")

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=${source}|${target}`
  const response = await fetch(url)
  if (!response.ok) throw new Error("Translation is unavailable right now.")
  const body = (await response.json()) as MemoryResponse
  const translated = body.responseData?.translatedText?.trim()
  if (!translated || body.responseStatus !== 200 || translated.includes("MYMEMORY WARNING")) {
    throw new Error("Translation is unavailable right now.")
  }
  return translated
}
