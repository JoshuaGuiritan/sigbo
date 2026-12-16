export const phraseCategories = [
  "Greetings",
  "Getting around",
  "Food",
  "Money and shopping",
  "Emergencies",
  "Being polite",
] as const

export type PhraseCategory = (typeof phraseCategories)[number]

export type Phrase = {
  id: string
  category: PhraseCategory
  en: string
  fil?: string
  ceb?: string
  idn: string
}

export const phrases: Phrase[] = [
  { id: "hello", category: "Greetings", en: "Hello", fil: "Kumusta", ceb: "Kumusta", idn: "Halo" },
  { id: "morning", category: "Greetings", en: "Good morning", fil: "Magandang umaga", ceb: "Maayong buntag", idn: "Selamat pagi" },
  { id: "afternoon", category: "Greetings", en: "Good afternoon", fil: "Magandang hapon", ceb: "Maayong hapon", idn: "Selamat siang" },
  { id: "evening", category: "Greetings", en: "Good evening", fil: "Magandang gabi", ceb: "Maayong gabii", idn: "Selamat malam" },
  { id: "how-are-you", category: "Greetings", en: "How are you?", fil: "Kumusta ka?", ceb: "Kumusta ka?", idn: "Apa kabar?" },
  { id: "thanks", category: "Greetings", en: "Thank you", fil: "Salamat", ceb: "Salamat", idn: "Terima kasih" },
  { id: "welcome", category: "Greetings", en: "You're welcome", fil: "Walang anuman", ceb: "Walay sapayan", idn: "Sama-sama" },
  { id: "yes", category: "Greetings", en: "Yes", fil: "Oo", ceb: "Oo", idn: "Ya" },
  { id: "no", category: "Greetings", en: "No", fil: "Hindi", ceb: "Dili", idn: "Tidak" },
  { id: "goodbye", category: "Greetings", en: "Goodbye", fil: "Paalam", ceb: "Adiyos", idn: "Sampai jumpa" },

  { id: "where", category: "Getting around", en: "Where is it?", fil: "Nasaan ito?", ceb: "Asa ni?", idn: "Di mana ini?" },
  { id: "fare", category: "Getting around", en: "How much is the fare?", fil: "Magkano ang pamasahe?", ceb: "Tagpila ang plete?", idn: "Berapa ongkosnya?" },
  { id: "stop", category: "Getting around", en: "Please stop here", fil: "Dito na lang po", ceb: "Dinhi ra", idn: "Berhenti di sini" },
  { id: "left", category: "Getting around", en: "Turn left", fil: "Kumaliwa", ceb: "Liko sa wala", idn: "Belok kiri" },
  { id: "right", category: "Getting around", en: "Turn right", fil: "Kumanan", ceb: "Liko sa tuo", idn: "Belok kanan" },
  { id: "straight", category: "Getting around", en: "Go straight", fil: "Diretso lang", ceb: "Deretso lang", idn: "Lurus saja" },
  { id: "airport", category: "Getting around", en: "To the airport, please", fil: "Sa paliparan po", ceb: "Sa tugpahanan, palihog", idn: "Ke bandara" },
  { id: "far", category: "Getting around", en: "How far is it?", fil: "Gaano kalayo?", ceb: "Unsa kalayo?", idn: "Seberapa jauh?" },

  { id: "water", category: "Food", en: "Water, please", fil: "Tubig po", ceb: "Tubig, palihog", idn: "Minta air" },
  { id: "this-one", category: "Food", en: "I would like this", fil: "Ito po", ceb: "Kini", idn: "Yang ini" },
  { id: "not-spicy", category: "Food", en: "Not spicy", fil: "Hindi maanghang", ceb: "Dili halang", idn: "Tidak pedas" },
  { id: "delicious", category: "Food", en: "This is delicious", fil: "Masarap", ceb: "Lami", idn: "Enak" },
  { id: "bill", category: "Food", en: "The bill, please", fil: "Bayad na po", ceb: "Bayad, palihog", idn: "Minta bon" },
  { id: "vegetarian", category: "Food", en: "I am vegetarian", fil: "Vegetarian ako", ceb: "Vegetarian ko", idn: "Saya vegetarian" },
  { id: "no-meat", category: "Food", en: "No meat", fil: "Walang karne", ceb: "Walay karne", idn: "Tanpa daging" },

  { id: "how-much", category: "Money and shopping", en: "How much is this?", fil: "Magkano ito?", ceb: "Tagpila ni?", idn: "Berapa harganya?" },
  { id: "expensive", category: "Money and shopping", en: "That is too expensive", fil: "Ang mahal", ceb: "Mahal ra", idn: "Terlalu mahal" },
  { id: "cheaper", category: "Money and shopping", en: "Can you lower the price?", fil: "Puwede po bang tumawad?", ceb: "Puydi pa ba og barato?", idn: "Bisa kurang?" },
  { id: "take-it", category: "Money and shopping", en: "I will take it", fil: "Kukunin ko", ceb: "Akoa na ni", idn: "Saya ambil" },
  { id: "cards", category: "Money and shopping", en: "Do you take cards?", fil: "Tumatanggap ba kayo ng card?", idn: "Bisa bayar pakai kartu?" },
  { id: "atm", category: "Money and shopping", en: "Where is an ATM?", fil: "Nasaan ang ATM?", ceb: "Asa ang ATM?", idn: "Di mana ATM?" },

  { id: "help", category: "Emergencies", en: "Help", fil: "Tulong", ceb: "Tabang", idn: "Tolong" },
  { id: "doctor", category: "Emergencies", en: "I need a doctor", fil: "Kailangan ko ng doktor", ceb: "Kinahanglan ko og doktor", idn: "Saya butuh dokter" },
  { id: "police", category: "Emergencies", en: "Please call the police", fil: "Tawagan ang pulis", ceb: "Tawagi ang pulis", idn: "Panggil polisi" },
  { id: "lost", category: "Emergencies", en: "I am lost", fil: "Nawawala ako", ceb: "Nawala ko", idn: "Saya tersesat" },
  { id: "hospital", category: "Emergencies", en: "Where is the hospital?", fil: "Nasaan ang ospital?", ceb: "Asa ang ospital?", idn: "Di mana rumah sakit?" },
  { id: "emergency", category: "Emergencies", en: "This is an emergency", fil: "Emerhensiya ito", ceb: "Emerhensya ni", idn: "Ini darurat" },

  { id: "please", category: "Being polite", en: "Please", fil: "Pakiusap", ceb: "Palihog", idn: "Tolong" },
  { id: "excuse", category: "Being polite", en: "Excuse me", fil: "Mawalang-galang po", ceb: "Pasayloa ko", idn: "Permisi" },
  { id: "sorry", category: "Being polite", en: "Sorry", fil: "Pasensya na", ceb: "Pasayloa ko", idn: "Maaf" },
  { id: "no-thanks", category: "Being polite", en: "No, thank you", fil: "Hindi, salamat", ceb: "Dili, salamat", idn: "Tidak, terima kasih" },
  { id: "understand", category: "Being polite", en: "I don't understand", fil: "Hindi ko maintindihan", ceb: "Wala ko kasabot", idn: "Saya tidak mengerti" },
  { id: "repeat", category: "Being polite", en: "Please say that again", fil: "Pakiulit", ceb: "Usba, palihog", idn: "Tolong ulangi" },
]

export const languagePairs = [
  { source: "en", target: "id", label: "English to Bahasa Indonesia" },
  { source: "id", target: "en", label: "Bahasa Indonesia to English" },
  { source: "en", target: "tl", label: "English to Filipino" },
  { source: "tl", target: "en", label: "Filipino to English" },
  { source: "tl", target: "id", label: "Filipino to Bahasa Indonesia" },
  { source: "id", target: "tl", label: "Bahasa Indonesia to Filipino" },
] as const

export function pairLabel(source: string, target: string) {
  return (
    languagePairs.find((pair) => pair.source === source && pair.target === target)?.label ??
    `${source} to ${target}`
  )
}
