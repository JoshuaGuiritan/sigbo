export const categories = [
  "Heritage",
  "Viewpoint",
  "Nature",
  "Food and city",
  "Day trip",
  "Island",
] as const

export type Category = (typeof categories)[number]

export type Place = {
  slug: string
  name: string
  area: string
  category: Category
  summary: string
  description: string
  suits: string
  hoursNote: string
  mapsQuery: string
  featured: boolean
}

const hoursNote = "Check current hours and fees before you go."

export const places: Place[] = [
  {
    slug: "magellans-cross",
    name: "Magellan's Cross",
    area: "Santo Niño, Cebu City",
    category: "Heritage",
    summary: "A pavilion in the basilica complex that marks the 1521 landing story visitors still come to see.",
    description:
      "The cross stands in a small octagonal pavilion beside the Basilica del Santo Niño, in the oldest part of downtown Cebu. People pause here between the church, the plaza, and the nearby fort, so it works well as the first stop on a walking loop. The ceiling painting and the votive candles are part of the visit, and the plaza is busy with vendors on most days. Give it a short stop, then walk the rest of the complex.",
    suits: "First-time visitors who want the historic center on foot.",
    hoursNote,
    mapsQuery: "Magellan's Cross Cebu City",
    featured: true,
  },
  {
    slug: "basilica-del-santo-nino",
    name: "Basilica del Santo Niño",
    area: "Santo Niño, Cebu City",
    category: "Heritage",
    summary: "The city's best-known church, facing a plaza that anchors downtown Cebu.",
    description:
      "The basilica is the working heart of downtown, not only a monument. Pilgrims and visitors share the courtyard, and the Santo Niño image is why many Filipino families time a trip around Sinulog. Dress with shoulders and knees covered if you plan to go inside. The plaza outside is an easy meeting point, and Magellan's Cross is a one-minute walk away.",
    suits: "Anyone walking the historic center, including a first morning in the city.",
    hoursNote,
    mapsQuery: "Basilica del Santo Niño Cebu",
    featured: true,
  },
  {
    slug: "fort-san-pedro",
    name: "Fort San Pedro",
    area: "Plaza Independencia, Cebu City",
    category: "Heritage",
    summary: "A small triangular stone fort beside Plaza Independencia.",
    description:
      "Fort San Pedro is a compact Spanish-era fort a short walk from the basilica. The ramparts are low and the grounds are easy to circle in well under an hour. It is a calm contrast to the traffic on the surrounding streets, and the plaza next door is a simple place to sit afterward. Pair it with the basilica rather than making a separate trip across town.",
    suits: "Walkers already in the Santo Niño and plaza area.",
    hoursNote,
    mapsQuery: "Fort San Pedro Cebu City",
    featured: false,
  },
  {
    slug: "colon-street",
    name: "Colon Street",
    area: "Colon, Cebu City",
    category: "Food and city",
    summary: "The old commercial street downtown, dense with shops, stalls, and jeepneys.",
    description:
      "Colon is often called the oldest street in the country, and it still feels like a working downtown rather than a set piece. The blocks mix hardware stores, eateries, and street vendors, and the sidewalks are narrow. Go in daylight, keep your bag in front of you, and treat it as a look at everyday Cebu. It sits close enough to the basilica to fold into the same walk.",
    suits: "Visitors who want the city's everyday commercial center, not a mall.",
    hoursNote,
    mapsQuery: "Colon Street Cebu City",
    featured: false,
  },
  {
    slug: "carbon-market",
    name: "Carbon Market",
    area: "Ermita, Cebu City",
    category: "Food and city",
    summary: "The city's main public market for produce, seafood, and cooked snacks.",
    description:
      "Carbon is where many Cebu households still shop. Stalls run from vegetables and fish to flowers and cheap meals, and the lanes are tight. Cash is the practical way to pay. Morning is the easiest time to see the market doing its real job. Taste cooked food from busy stalls, and skip anything that has been sitting unrefrigerated in the heat.",
    suits: "Curious eaters who are comfortable in a busy wet market.",
    hoursNote,
    mapsQuery: "Carbon Market Cebu City",
    featured: false,
  },
  {
    slug: "casa-gorordo-museum",
    name: "Casa Gorordo Museum",
    area: "Parian, Cebu City",
    category: "Heritage",
    summary: "A restored 19th-century house museum in the old Parian district.",
    description:
      "Casa Gorordo shows how a prosperous Cebu family lived, with the kitchen, galleries, and courtyard of a bahay na bato. It is quieter than the basilica plaza and easier to enjoy slowly. The surrounding Parian streets still have other ancestral houses within a few blocks. Read the room labels and do not expect a large modern museum.",
    suits: "Travelers who like houses, neighborhoods, and a slower hour.",
    hoursNote,
    mapsQuery: "Casa Gorordo Museum Cebu",
    featured: false,
  },
  {
    slug: "yap-san-diego-ancestral-house",
    name: "Yap-San Diego Ancestral House",
    area: "Parian, Cebu City",
    category: "Heritage",
    summary: "One of the older stone-and-wood houses still standing in Parian.",
    description:
      "The Yap-San Diego house is a small ancestral home near Casa Gorordo, kept as a house you walk through rather than a large gallery. The rooms are close and the visit is short. It makes the most sense on the same stroll as the other Parian houses, not as a cross-town destination on its own. Ask before you photograph interiors.",
    suits: "People already walking Parian who want a second old house.",
    hoursNote,
    mapsQuery: "Yap-San Diego Ancestral House Cebu",
    featured: false,
  },
  {
    slug: "cebu-taoist-temple",
    name: "Cebu Taoist Temple",
    area: "Beverly Hills, Cebu City",
    category: "Heritage",
    summary: "A hilltop Taoist temple with terraces above the city.",
    description:
      "The temple climbs a ridge in Beverly Hills, with courts, incense, and a view back toward the city and the strait. Shoulders and knees should be covered, and some inner halls ask you to remove your shoes. It is a taxi or ride-hail trip from downtown, not a walk. The road up is steep, so agree on the return ride before you start the visit.",
    suits: "A half-morning trip when you want height without leaving the city.",
    hoursNote,
    mapsQuery: "Cebu Taoist Temple Beverly Hills",
    featured: false,
  },
  {
    slug: "temple-of-leah",
    name: "Temple of Leah",
    area: "Busay, Cebu City",
    category: "Viewpoint",
    summary: "A hillside memorial building with a wide deck over Cebu's north side.",
    description:
      "Temple of Leah sits on the Busay ridge and is visited mainly for the terrace and the view toward the city, Mactan, and the water. The building itself is a private memorial that was opened to visitors. Late afternoon is the usual time to go, before the light drops and the road back gets fully dark. Combine it with Tops only if you are happy to spend the whole outing on the hill.",
    suits: "A sunset stop for people who do not mind a ride up the ridge.",
    hoursNote,
    mapsQuery: "Temple of Leah Cebu",
    featured: true,
  },
  {
    slug: "tops-lookout",
    name: "Tops Lookout",
    area: "Busay, Cebu City",
    category: "Viewpoint",
    summary: "The familiar ridge viewpoint above Cebu City.",
    description:
      "Tops is the standard lookout for a first view of the city, the port, and Mactan beyond it. You reach it by road up Busay, and the last stretch is often done in the site's own shuttle from a lower parking area. Go for the view, not for a long hike. Clear weather matters more than the time of day, though late afternoon is popular. Have a ride arranged for the way down.",
    suits: "First-time visitors who want one reliable city view.",
    hoursNote,
    mapsQuery: "Tops Lookout Cebu City",
    featured: true,
  },
  {
    slug: "sirao-garden",
    name: "Sirao Garden",
    area: "Sirao, Cebu City",
    category: "Nature",
    summary: "Flower gardens on the way up toward the Busay ridge.",
    description:
      "Sirao Garden is a set of planted terraces on the road that climbs out of the city toward the mountains. People go for photos among the flowers, and the place is busiest when the weather is bright and on weekends. It is not a wild trail. Pair it with Tops or Temple of Leah only if the group likes several short stops in one ride, rather than one long one.",
    suits: "A relaxed photo stop on the way to the ridge viewpoints.",
    hoursNote,
    mapsQuery: "Sirao Garden Cebu",
    featured: false,
  },
  {
    slug: "jumalon-butterfly-sanctuary",
    name: "Jumalon Butterfly Sanctuary",
    area: "Basak, Cebu City",
    category: "Nature",
    summary: "A small family-run butterfly garden in a residential part of the city.",
    description:
      "Jumalon is a modest garden and gallery in Basak, built around live butterflies and a long-running family collection. It is a neighborhood visit, not a theme park, and the scale is small. Children who can move quietly tend to enjoy it. Confirm they are open before you cross town, because a small site can close for the day without much notice.",
    suits: "Families and anyone who wants a quiet hour off the main circuit.",
    hoursNote,
    mapsQuery: "Jumalon Butterfly Sanctuary Cebu",
    featured: false,
  },
  {
    slug: "mactan-shrine",
    name: "Mactan Shrine",
    area: "Mactan, Lapu-Lapu City",
    category: "Heritage",
    summary: "The shore shrine to Lapu-Lapu, across the bridges on Mactan Island.",
    description:
      "Mactan Shrine sits on the island where the 1521 battle is remembered, with monuments to Lapu-Lapu and a smaller marker for Magellan. It is an open shore site, easy to combine with a Mactan beach or with the ride in from the airport. The heat on the promenade is real at midday. Read both monuments and treat it as a short outdoor stop.",
    suits: "Travelers already on Mactan, or anyone flying into the airport nearby.",
    hoursNote,
    mapsQuery: "Mactan Shrine Lapu-Lapu",
    featured: false,
  },
  {
    slug: "ayala-center-cebu",
    name: "Ayala Center Cebu",
    area: "Cebu Business Park",
    category: "Food and city",
    summary: "The main mall and dining cluster in Cebu Business Park.",
    description:
      "Ayala Center is the practical base for air conditioning, reliable meals, card payments, and ATMs when you need a break from the heat. The surrounding Business Park streets add more restaurants in the evening. It is also a simple landmark for telling a taxi driver where you are staying nearby. Use it as a reset, then go back out to the places that are not indoors.",
    suits: "A meal, a cash stop, or an easy evening when the group is tired.",
    hoursNote,
    mapsQuery: "Ayala Center Cebu",
    featured: false,
  },
  {
    slug: "sm-seaside-city",
    name: "SM Seaside City",
    area: "South Road Properties, Cebu City",
    category: "Food and city",
    summary: "The large mall on the South Road Properties reclamation, facing the water.",
    description:
      "SM Seaside is a full-size mall on the SRP, useful for food courts, groceries, and getting out of the rain. The complex is big enough that you should pick a door to meet at. It is not in the historic center, so budget a ride. The waterfront side is the part that feels different from a generic mall. Go when you want services, not when you want old Cebu.",
    suits: "Rainy afternoons and groups who want many food choices in one building.",
    hoursNote,
    mapsQuery: "SM Seaside City Cebu",
    featured: false,
  },
  {
    slug: "it-park",
    name: "Cebu IT Park",
    area: "Apas, Cebu City",
    category: "Food and city",
    summary: "A walkable cluster of offices, cafes, and late restaurants in Lahug.",
    description:
      "IT Park is where a lot of the city's office workers eat. The blocks are easier to walk than downtown, and the cafes stay open later than the heritage sites. It is a good place for coffee, a proper meal, or a backup plan when a beach day gets rained out. In the evening the restaurants fill with people who work in the towers, which is part of the point.",
    suits: "Coffee, dinner, and a walkable night that is not a mall corridor.",
    hoursNote,
    mapsQuery: "Cebu IT Park",
    featured: false,
  },
  {
    slug: "kawasan-falls",
    name: "Kawasan Falls",
    area: "Badian, southwest Cebu",
    category: "Day trip",
    summary: "The turquoise canyon falls south of the city, a full day out and back.",
    description:
      "Kawasan is a series of falls in Badian, reached by road south from Cebu City and then a walk in from the village. The water is the reason to go, and the site can be crowded. The trip takes most of a day once you add the ride both ways. Wear shoes you can get wet, and do not treat the canyoneering route as a casual add-on unless the group has booked a guided descent. Check conditions locally that morning.",
    suits: "A dedicated day trip for people who want a swim, not a quick stop.",
    hoursNote,
    mapsQuery: "Kawasan Falls Badian",
    featured: true,
  },
  {
    slug: "osmena-peak",
    name: "Osmeña Peak",
    area: "Dalaguete, southeast Cebu",
    category: "Day trip",
    summary: "A short ridge hike in southern Cebu with views over the hills.",
    description:
      "Osmeña Peak is a grassy summit near Dalaguete, reached by road south and then a short walk up from the trail start. The hike itself is not long, but the drive from Cebu City is. Morning gives you a better chance of a clear ridge. Bring water, and skip it in heavy rain when the path is slick. It is a different day from Kawasan, so do not try to force both unless you are staying farther south.",
    suits: "Walkers who want a half-day or full-day hill trip.",
    hoursNote,
    mapsQuery: "Osmeña Peak Dalaguete",
    featured: false,
  },
  {
    slug: "moalboal",
    name: "Moalboal",
    area: "Moalboal, southwest Cebu",
    category: "Day trip",
    summary: "A west-coast town known for the sardine run and nearby reefs.",
    description:
      "Moalboal is a coastal town on the southwest side of the island. Panagsama is the usual base, and the sardine ball off the beach is the sight people swim out to see with a mask. The town also sends boats toward Pescador Island when the sea allows. From Cebu City it is a day out, or better an overnight if you want an unhurried swim. Ask a local shop about current water conditions before you go in.",
    suits: "Snorkelers planning a west-coast day or an overnight.",
    hoursNote,
    mapsQuery: "Panagsama Beach Moalboal",
    featured: false,
  },
  {
    slug: "bantayan-island",
    name: "Bantayan Island",
    area: "Bantayan, northern Cebu",
    category: "Island",
    summary: "A low, sandy island north of Cebu, reached by road and a ferry.",
    description:
      "Bantayan is the relaxed northern island people visit for long beaches, grilled seafood, and not much of a schedule. You ride north to a port such as Hagnaya, then take a ferry across. It does not fit in a comfortable day from Cebu City. Stay at least one night if you go. Santa Fe is the usual landing town. Check the day's ferry schedule at the port rather than trusting an old timetable.",
    suits: "A slow beach overnight, especially if the group wants sand more than sightseeing.",
    hoursNote,
    mapsQuery: "Santa Fe Bantayan Island",
    featured: true,
  },
  {
    slug: "malapascua",
    name: "Malapascua",
    area: "Daanbantayan, northern Cebu",
    category: "Island",
    summary: "A small northern island known for thresher shark dives at Monad Shoal.",
    description:
      "Malapascua sits off the northern tip of Cebu and is a boat ride from Maya port. Divers know it for early thresher shark trips. The island itself is small, walkable, and built around the beach. Like Bantayan, it is an overnight from the city, not a side errand. Non-divers can still enjoy the beach, but the boat and the schedule are the real commitment.",
    suits: "Divers, and beach travelers who are fine with a farther boat.",
    hoursNote,
    mapsQuery: "Malapascua Island Cebu",
    featured: false,
  },
]

export function getPlace(slug: string) {
  return places.find((place) => place.slug === slug)
}

export function featuredPlaces() {
  return places.filter((place) => place.featured).slice(0, 6)
}
