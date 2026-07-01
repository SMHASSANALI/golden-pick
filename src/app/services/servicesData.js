import { KeyIcon, GarageIcon, WindowIcon, SparkleIcon } from "../components/icons";
import { SERVICE_IMAGES } from "../components/images";

export const SERVICES = {
  locksmith: {
    slug: "locksmith",
    title: "Locksmith",
    icon: KeyIcon,
    urgent: true,
    tagline: "24/7 Emergency Locksmith Services Across Florida",
    subheadline:
      "Locked out, need a rekey, or want a smart lock installed? Our licensed locksmiths are on-site within 30 minutes, day or night.",
    image: SERVICE_IMAGES.Locksmith,
    ctaLabel: "Call an Emergency Locksmith",
    ctaHref: "tel:+18005551234",
    metaTitle: "24/7 Emergency Locksmith Florida | On-Site in 30 Min | Goldenpick",
    metaDescription:
      "Locked out of your home or car in Florida? Goldenpick locksmiths respond in under 30 minutes, 24/7. Rekeying, smart locks, and car key replacement. Call now.",
    keywords: [
      "emergency locksmith florida",
      "locked out of house",
      "24 hour locksmith",
      "rekey locks",
      "smart lock installation",
      "car key replacement",
    ],
    highlights: [
      "24/7 emergency lockout assistance for homes and vehicles",
      "Full rekeying service after a move-in or lost key",
      "Smart lock installation and setup (Schlage, August, Yale, and more)",
      "Car key replacement and duplication on-site",
      "Average dispatch time under 30 minutes statewide",
    ],
    pricing: [
      { label: "Standard Lockout (Home or Car)", range: "$59 – $95" },
      { label: "Lock Rekey (per lock)", range: "$35 – $55" },
      { label: "Smart Lock Installation", range: "$120 – $220" },
      { label: "Car Key Replacement", range: "$150 – $280" },
    ],
    pricingNote:
      "Final price depends on lock type and time of day. After-hours emergency calls (10pm–6am) include a flat dispatch fee, always quoted before we start.",
    process: [
      {
        title: "Call or Text Dispatch",
        description:
          "Reach a real person 24/7. Tell us your ZIP code and what's going on — we quote a price range on the spot.",
      },
      {
        title: "Technician En Route",
        description:
          "A licensed, background-checked locksmith is dispatched immediately, with an average arrival time under 30 minutes.",
      },
      {
        title: "Fixed On-Site, Flat Rate",
        description:
          "We confirm the final price before touching your lock. No damage to your door, no surprise fees on the invoice.",
      },
    ],
    faqs: [
      {
        q: "How fast can a locksmith reach me?",
        a: "Our average dispatch time is under 30 minutes across our Florida service areas, 24 hours a day. Response time can vary slightly during major storms.",
      },
      {
        q: "Will you damage my door to get me back in?",
        a: "No. Our locksmiths are trained in non-destructive entry techniques for the vast majority of lockouts, so your existing lock and door stay intact.",
      },
      {
        q: "Do you offer car key replacement?",
        a: "Yes — we cut and program replacement keys and key fobs for most makes and models on-site, without a tow to the dealership.",
      },
      {
        q: "How do I know the locksmith is legitimate?",
        a: "Every Goldenpick technician arrives in a marked vehicle, wears a photo ID badge, and will provide a written quote before any work begins.",
      },
    ],
  },
  "garage-doors": {
    slug: "garage-doors",
    title: "Garage Doors",
    icon: GarageIcon,
    urgent: true,
    tagline: "Fast, Reliable Garage Door Repair & Installation",
    subheadline:
      "From a snapped spring to a door stuck off-track, our technicians fix it right the first time — plus new openers and safety inspections.",
    image: SERVICE_IMAGES["Garage Doors"],
    ctaLabel: "Book a Repair Appointment",
    ctaHref: "#contact",
    metaTitle: "Garage Door Repair Florida | Same-Day Spring & Opener Service | Goldenpick",
    metaDescription:
      "Broken garage door spring, off-track door, or opener issue? Goldenpick offers same-day garage door repair and installation across Florida with flat-rate pricing.",
    keywords: [
      "garage door repair florida",
      "broken garage door spring",
      "garage door opener installation",
      "garage door off track",
      "garage door safety inspection",
    ],
    highlights: [
      "Broken spring replacement, same-day in most cases",
      "Off-track and misaligned garage door repair",
      "New garage door opener installation (Chamberlain, LiftMaster, Genie)",
      "Routine safety inspections for wind-load compliance",
      "Upfront, flat-rate pricing before any work begins",
    ],
    pricing: [
      { label: "Spring Replacement (per spring)", range: "$150 – $290" },
      { label: "Off-Track Door Repair", range: "$125 – $250" },
      { label: "New Opener Installation", range: "$220 – $450" },
      { label: "Wind-Load Safety Inspection", range: "$79 flat" },
    ],
    pricingNote:
      "Pricing varies by door weight and spring system (torsion vs. extension). We always inspect and quote before starting repair work.",
    process: [
      {
        title: "Describe the Issue",
        description:
          "Tell us what the door is doing (won't open, stuck off-track, loud noise) — we'll often know the likely cause before we arrive.",
      },
      {
        title: "On-Site Diagnosis",
        description:
          "A technician inspects springs, cables, tracks, and the opener, then gives you a flat-rate quote for the fix.",
      },
      {
        title: "Repair & Safety Check",
        description:
          "We complete the repair same-day in most cases and run a full safety check, including auto-reverse and wind-load rating.",
      },
    ],
    faqs: [
      {
        q: "Why did my garage door spring break?",
        a: "Garage door springs are rated for a set number of open/close cycles (typically 10,000+) and wear out over time, especially in Florida's heat and humidity. It's a normal part of garage door maintenance.",
      },
      {
        q: "Can I replace a garage door spring myself?",
        a: "We don't recommend it. Torsion springs are under extreme tension and can cause serious injury without the right tools and training.",
      },
      {
        q: "Do you install new garage door openers?",
        a: "Yes, we install and program openers from Chamberlain, LiftMaster, and Genie, including smartphone-enabled models.",
      },
      {
        q: "Is same-day garage door repair available?",
        a: "In most of our Florida service areas, yes — call before 3pm for the best chance of same-day service.",
      },
    ],
  },
  "doors-windows": {
    slug: "doors-windows",
    title: "Doors & Windows",
    icon: WindowIcon,
    urgent: false,
    tagline: "Hurricane-Ready Impact Windows & Doors",
    subheadline:
      "Built for Florida storm seasons — impact window installation, glass replacement, weatherproofing, and patio door repair from a licensed local crew.",
    image: SERVICE_IMAGES["Doors & Windows"],
    ctaLabel: "Schedule Your Free Home Estimate",
    ctaHref: "#contact",
    metaTitle: "Impact Windows & Doors Florida | Free Estimate | Goldenpick",
    metaDescription:
      "Hurricane-rated impact window and door installation across Florida. Glass replacement, weatherproofing, and patio door repair. Get a free in-home estimate.",
    keywords: [
      "impact windows florida",
      "hurricane windows installation",
      "glass replacement",
      "patio door repair",
      "weatherproofing windows",
    ],
    highlights: [
      "Impact-rated window installation built for hurricane season",
      "Glass replacement and repair for cracked or fogged panes",
      "Weatherproofing and sealing to cut energy costs",
      "Sliding and patio door repair and replacement",
      "Free, no-obligation in-home estimate",
    ],
    pricing: [
      { label: "Impact Window (per window, installed)", range: "$650 – $1,200" },
      { label: "Glass Pane Replacement", range: "$180 – $400" },
      { label: "Sliding Patio Door Repair", range: "$150 – $350" },
      { label: "In-Home Estimate", range: "Free" },
    ],
    pricingNote:
      "Impact window pricing depends on size, glazing, and frame material. Ask about financing and hurricane-insurance discount eligibility during your free estimate.",
    process: [
      {
        title: "Book a Free Estimate",
        description:
          "Schedule an in-home visit — we measure every window and door and assess your current hurricane rating.",
      },
      {
        title: "Choose Your Materials",
        description:
          "Pick impact glass and frame options based on budget and your home's wind-load zone, with a written, itemized quote.",
      },
      {
        title: "Professional Installation",
        description:
          "Our licensed crew installs and seals everything to code, then walks you through your new hurricane rating and warranty.",
      },
    ],
    faqs: [
      {
        q: "Do impact windows actually lower my insurance?",
        a: "In many Florida counties, impact-rated windows and doors qualify homeowners for a wind mitigation insurance discount — we provide the paperwork you'll need.",
      },
      {
        q: "How long does impact window installation take?",
        a: "A typical whole-home installation takes 1–3 days depending on the number of openings, with minimal disruption to your household.",
      },
      {
        q: "Can you repair just one cracked window instead of replacing it?",
        a: "Yes — if the frame is in good shape, we can often replace just the glass pane rather than the entire window unit.",
      },
      {
        q: "Is the in-home estimate really free?",
        a: "Yes, with no obligation. We measure, assess your current windows, and provide a written quote at no cost.",
      },
    ],
  },
  cleaning: {
    slug: "cleaning",
    title: "Cleaning Services",
    icon: SparkleIcon,
    urgent: false,
    tagline: "Deep, Reliable Home Cleaning You Can Schedule Online",
    subheadline:
      "Recurring maid service, move-in/move-out cleans, and post-construction cleanup — book in minutes and get a confirmation text right away.",
    image: SERVICE_IMAGES["Cleaning Services"],
    ctaLabel: "Get an Instant Cleaning Quote",
    ctaHref: "#contact",
    metaTitle: "House Cleaning Services Florida | Instant Online Quote | Goldenpick",
    metaDescription:
      "Book deep cleaning, recurring maid service, or move-in/move-out cleaning across Florida. Instant online quote and same-week availability with Goldenpick.",
    keywords: [
      "house cleaning services florida",
      "maid service near me",
      "deep cleaning service",
      "move out cleaning",
      "recurring cleaning service",
    ],
    highlights: [
      "Deep cleaning for kitchens, bathrooms, and living spaces",
      "Recurring weekly, biweekly, or monthly maid service",
      "Move-in / move-out cleaning for renters and homeowners",
      "Post-construction cleanup after a remodel",
      "Instant online quote based on square footage",
    ],
    pricing: [
      { label: "Standard Clean (up to 1,500 sq ft)", range: "$120 – $180" },
      { label: "Deep Clean (up to 1,500 sq ft)", range: "$220 – $320" },
      { label: "Move-In / Move-Out Clean", range: "$250 – $400" },
      { label: "Recurring Service Discount", range: "10% off every visit" },
    ],
    pricingNote:
      "Pricing scales with square footage and number of bathrooms. Recurring customers lock in a discounted rate on every visit.",
    process: [
      {
        title: "Get an Instant Quote",
        description:
          "Answer 3 quick questions online — service type, square footage, and ZIP code — for an instant price estimate.",
      },
      {
        title: "Confirm & Schedule",
        description:
          "Pick a date that works for you. You'll get a text confirmation within 2 minutes of booking.",
      },
      {
        title: "Cleaning Day",
        description:
          "Our vetted, background-checked cleaning team arrives on time and follows a detailed room-by-room checklist.",
      },
    ],
    faqs: [
      {
        q: "How is the price calculated?",
        a: "Pricing is based on square footage, number of bedrooms/bathrooms, and whether you choose a standard clean, deep clean, or move-out clean.",
      },
      {
        q: "Do I need to be home during the cleaning?",
        a: "No — many customers provide entry instructions and are not home. Our teams are background-checked and insured.",
      },
      {
        q: "What's included in a deep clean vs. a standard clean?",
        a: "A deep clean adds baseboards, interior windows, inside the fridge/oven upon request, and detailed grout and fixture scrubbing on top of the standard checklist.",
      },
      {
        q: "Can I set up recurring cleaning?",
        a: "Yes — weekly, biweekly, and monthly plans are available, and recurring customers receive a discounted rate on every visit.",
      },
    ],
  },
};

export const SERVICE_LIST = Object.values(SERVICES);
