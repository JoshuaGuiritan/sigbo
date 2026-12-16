import { useEffect, useState } from "react"
import { Link } from "react-router"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const sections = [
  { id: "airport", title: "Airport to the city" },
  { id: "around", title: "Getting around" },
  { id: "money", title: "Money habits" },
  { id: "food", title: "Food to try" },
  { id: "phone", title: "Phone and power" },
  { id: "weather", title: "Weather" },
  { id: "emergency", title: "Emergency" },
]

export function GuidePage() {
  const [open, setOpen] = useState<string>("airport")
  const [sheetOpen, setSheetOpen] = useState(false)

  useEffect(() => {
    const id = window.location.hash.replace("#", "")
    if (sections.some((section) => section.id === id)) {
      setOpen(id)
    }
  }, [])

  function jump(id: string) {
    setOpen(id)
    setSheetOpen(false)
    window.history.replaceState(null, "", `#${id}`)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Guide</h1>
          <p className="mt-1 text-sm text-muted-foreground">Practical notes for a few days in Cebu. Fares change, so check them on the day.</p>
        </div>
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button type="button" variant="outline" className="h-11 min-h-11 md:hidden">
              Sections
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-2xl pb-[env(safe-area-inset-bottom)]">
            <SheetHeader>
              <SheetTitle>Sections</SheetTitle>
              <SheetDescription>Jump to a topic.</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-2 px-4 pb-4">
              {sections.map((section) => (
                <Button
                  key={section.id}
                  type="button"
                  variant="outline"
                  className="h-11 min-h-11 justify-start"
                  onClick={() => jump(section.id)}
                >
                  {section.title}
                </Button>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <Accordion type="single" collapsible value={open} onValueChange={setOpen}>
        <AccordionItem value="airport" id="airport">
          <AccordionTrigger className="min-h-11 text-base">Airport to the city</AccordionTrigger>
          <AccordionContent className="text-sm leading-6 text-muted-foreground">
            <p>
              You land at Mactan-Cebu International Airport (CEB) on Mactan Island, across the bridges from Cebu City.
              MyBus runs a public bus toward the city and the malls. Airport taxis queue outside arrivals. Ride-hailing
              apps also pick up from the designated bays once you have a local connection.
            </p>
            <p>Fares change and should be checked on the day. Do not budget from a number you saw months ago.</p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="around" id="around">
          <AccordionTrigger className="min-h-11 text-base">Getting around</AccordionTrigger>
          <AccordionContent className="text-sm leading-6 text-muted-foreground">
            <p>
              For a short visit, taxis and ride-hailing are the straightforward way between neighborhoods. Jeepneys are
              the local transit on fixed roads. Habal-habal motorcycle rides are a local option for short hops. Use them
              with caution, and skip them if the group is unsure.
            </p>
            <p>
              Ferries reach the islands, including Bantayan and Malapascua. Check the port and the day’s schedule in
              person. This guide does not track live routes.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="money" id="money">
          <AccordionTrigger className="min-h-11 text-base">Money habits</AccordionTrigger>
          <AccordionContent className="text-sm leading-6 text-muted-foreground">
            <p>
              ATMs are easy to find in malls such as Ayala Center and SM Seaside. Markets, small eateries, and many taxis
              still expect cash. Cards work in larger shops. Tipping is appreciated and not mandatory. Round up a meal or
              leave a small note when the service was good.
            </p>
            <p>
              <Link to="/convert" className="inline-flex min-h-11 items-center font-medium text-primary">
                Convert a peso amount
              </Link>{" "}
              before you agree to a price.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="food" id="food">
          <AccordionTrigger className="min-h-11 text-base">Food to try</AccordionTrigger>
          <AccordionContent className="text-sm leading-6 text-muted-foreground">
            <p>
              Lechon Cebu is the roast pig the city is known for. Puso is hanging rice, sold beside grilled meat and at
              sutukil stalls, where you choose seafood to cook. Ngohiong is a fried roll from downtown. Chicharon is the
              crunchy pork snack. Mangoes are the easy gift. Silog breakfasts are garlic rice, egg, and a meat such as
              tapa or longganisa.
            </p>
            <p>
              <Link to="/translate?category=Food" className="inline-flex min-h-11 items-center font-medium text-primary">
                Open the food phrases
              </Link>
              .
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="phone" id="phone">
          <AccordionTrigger className="min-h-11 text-base">Phone and power</AccordionTrigger>
          <AccordionContent className="text-sm leading-6 text-muted-foreground">
            <p>
              Globe, Smart, and DITO are the main mobile networks. Airport booths sell tourist SIMs if your phone is
              unlocked. Power is 220V at 60Hz. Plug types A, B, and C are commonly encountered. A simple adapter covers
              most hotel rooms.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="weather" id="weather">
          <AccordionTrigger className="min-h-11 text-base">Weather</AccordionTrigger>
          <AccordionContent className="text-sm leading-6 text-muted-foreground">
            <p>
              Cebu is tropical. It is generally warmer and wetter roughly June through November, and drier roughly
              December through May. That is climate, not a promise for your week. The live forecast on the home page is
              the current condition.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="emergency" id="emergency">
          <AccordionTrigger className="min-h-11 text-base">Emergency</AccordionTrigger>
          <AccordionContent className="text-sm leading-6 text-muted-foreground">
            <p>
              Call 911. Save your hotel address in Filipino or English in your phone so you can show it. The phrasebook
              has short lines for help, a doctor, and the police.
            </p>
            <p>
              <Link to="/translate?category=Emergencies" className="inline-flex min-h-11 items-center font-medium text-primary">
                Open emergency phrases
              </Link>
              .
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
