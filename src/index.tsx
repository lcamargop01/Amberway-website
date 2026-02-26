import { Hono } from 'hono'
import { amberwayPage } from './pages/amberway'
import { coolBarnsPage } from './pages/coolbarns'
import { equiluminationPage } from './pages/equilumination'
import { pavesafePage } from './pages/pavesafe'

const app = new Hono()

// Main site - Amberway Equine
app.get('/', (c) => c.html(amberwayPage()))
app.get('/amberway', (c) => c.html(amberwayPage()))

// Sister sites
app.get('/coolbarns', (c) => c.html(coolBarnsPage()))
app.get('/equilumination', (c) => c.html(equiluminationPage()))
app.get('/pavesafe', (c) => c.html(pavesafePage()))

// API endpoint for reviews
app.get('/api/reviews/:brand', (c) => {
  const brand = c.req.param('brand')
  return c.json(getReviews(brand))
})

function getReviews(brand: string) {
  const reviews: Record<string, any[]> = {
    amberway: [
      { name: "Sarah M.", location: "Wellington, FL", rating: 5, text: "Amberway transformed our entire barn. The StableComfort mattresses are incredible — our horses are calmer and healthier. The one-stop-shop approach saved us weeks of sourcing.", date: "2025-11-15", verified: true },
      { name: "Dr. James K.", location: "Lexington, KY", rating: 5, text: "As an equine vet, I recommend Amberway to every client. Their products reduce joint stress and respiratory issues. The stall grid system alone has been a game-changer for my own facility.", date: "2025-10-22", verified: true },
      { name: "Margaret H.", location: "Ocala, FL", rating: 5, text: "We outfitted our 40-stall facility completely through Amberway. From Lucas stalls to arena footing, everything arrived on time and the quality is unmatched. Five years in and everything looks brand new.", date: "2025-09-10", verified: true },
      { name: "Tom & Lisa R.", location: "Middleburg, VA", rating: 4, text: "Wonderful experience from start to finish. Their design center in Wellington helped us visualize everything before committing. Only wish they had more color options for some fencing.", date: "2025-08-05", verified: true },
      { name: "Carlos D.", location: "Aiken, SC", rating: 5, text: "The Kraft horse walker we purchased through Amberway has been running flawlessly for two years. Their customer service team goes above and beyond — they even helped with installation planning.", date: "2025-07-18", verified: true },
      { name: "Emily W.", location: "Thermal, CA", rating: 5, text: "I've tried other equine suppliers and nothing compares. Amberway carries only premium products, and they truly understand the equestrian lifestyle. Highly recommend their fly spray systems too.", date: "2025-06-30", verified: true },
    ],
    coolbarns: [
      { name: "Robert T.", location: "Ocala, FL", rating: 5, text: "These fans are unbelievably quiet. My horses used to be anxious around fans, but Cool Barns models run so smoothly they don't even flinch. Air circulation has drastically improved.", date: "2025-11-02", verified: true },
      { name: "Jennifer S.", location: "Aiken, SC", rating: 5, text: "Florida summers are brutal. Cool Barns installed a complete system for our 24-stall barn and the temperature difference is remarkable. Energy bills actually went DOWN.", date: "2025-10-15", verified: true },
      { name: "Mark & Paula B.", location: "Wellington, FL", rating: 5, text: "We run a large boarding operation and healthy air circulation is non-negotiable. Cool Barns designed a custom solution that handles our unique barn layout perfectly.", date: "2025-09-20", verified: true },
      { name: "Diana L.", location: "Lexington, KY", rating: 4, text: "Great fans, great service. The evaporative cooling option was perfect for our hot summers. Only reason for 4 stars is we wish installation was included in the base price.", date: "2025-08-08", verified: true },
      { name: "Steve K.", location: "Middleburg, VA", rating: 5, text: "Third barn we've equipped with Cool Barns. Low energy consumption, high airflow — exactly what you need. Our vet noticed fewer respiratory issues since installation.", date: "2025-07-25", verified: true },
    ],
    equilumination: [
      { name: "Wellington Equestrian Center", location: "Wellington, FL", rating: 5, text: "EquiLumination lit our entire indoor arena and all 60 stalls. The LED high bays produce incredible, even light with zero flicker. Our riders love training here now.", date: "2025-11-08", verified: true },
      { name: "David & Karen P.", location: "Ocala, FL", rating: 5, text: "We switched from metal halides to EquiLumination's LEDs and our energy bill dropped by 60%. The light quality is superior and the fixtures are built to last in barn conditions.", date: "2025-10-18", verified: true },
      { name: "Pine Hill Farm", location: "Aiken, SC", rating: 5, text: "Our architect specifically recommended EquiLumination. The vapor-proof fixtures in our wash stalls have held up perfectly through years of daily power-washing. Brilliant products.", date: "2025-09-05", verified: true },
      { name: "Christina M.", location: "Lexington, KY", rating: 5, text: "The difference proper lighting makes is extraordinary. EquiLumination designed a layout that eliminated shadows in our breeding shed. Horses are calmer and handlers feel safer.", date: "2025-08-22", verified: true },
      { name: "George R.", location: "Thermal, CA", rating: 4, text: "Excellent commercial-grade lighting. Specified by our builder and we couldn't be happier. The LED retrofit options for existing fluorescent fixtures saved us a fortune.", date: "2025-07-12", verified: true },
    ],
    pavesafe: [
      { name: "Churchill Downs Facility Mgr", location: "Louisville, KY", rating: 5, text: "PaveSafe pavers have been installed in our walking ring for over a decade. The traction in wet conditions is unmatched. We've had zero slip incidents since installation.", date: "2025-11-12", verified: true },
      { name: "Keeneland Racing", location: "Lexington, KY", rating: 5, text: "We chose PaveSafe for our paddock and saddling areas because of the proven performance. The recycled rubber is environmentally responsible and the look is classically elegant.", date: "2025-10-25", verified: true },
      { name: "Laura & Brian F.", location: "Wellington, FL", rating: 5, text: "Our barn aisle ways look incredible with PaveSafe pavers. Easy to clean, shock-absorbing, and the Terra Cotta color complements our barn perfectly. Best investment we've made.", date: "2025-09-18", verified: true },
      { name: "Dr. Michelle T., DVM", location: "Ocala, FL", rating: 5, text: "I recommend PaveSafe for breeding barns without hesitation. The anti-bacterial properties and slip resistance make it the safest flooring for both horses and handlers.", date: "2025-08-30", verified: true },
      { name: "Ranch Del Sol", location: "Thermal, CA", rating: 4, text: "Beautiful product, easy installation. We did our entire wash stall and grooming area in Slate Grey. The only note is to plan for the weight — they're heavy but that's part of what makes them durable!", date: "2025-07-20", verified: true },
    ],
  }
  return reviews[brand] || []
}

export default app
