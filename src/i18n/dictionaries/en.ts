/**
 * English copy — the source of truth for the dictionary shape.
 * Every other language must provide the same keys (see hi.ts).
 * Placeholders like {brand} / {topic} are filled at runtime.
 */
export const en = {
  meta: {
    title: "{brand} — Steel Almirahs & Agricultural Machinery Repair in {location}",
    titleNoLocation: "{brand} — Steel Almirahs & Agricultural Machinery Repair",
    description:
      "New steel almirahs, custom sizes and almirah repair for your home, plus dependable agricultural machinery repair in {location}. Built Strong. Repaired Right.",
    ogAlt: "{brand} — Steel almirahs and agricultural machinery repair",
  },
  /** Display name of the service area in this language (address itself stays as in config). */
  place: { city: "Raipur", location: "Raipur, Chhattisgarh" },
  brand: {
    descriptor: "Metal Fabrication & Agricultural Engineering",
    tagline: "Built Strong. Repaired Right.",
    logoSub: "Engineering · Raipur",
  },
  common: {
    skip: "Skip to content",
    getQuote: "Get a Quote",
    whatsapp: "WhatsApp",
    call: "Call",
    enquire: "Enquire",
    enquireAbout: "Enquire about {item}",
    ourWorkshop: "Our workshop",
    illustrative: "Illustrative",
    language: "Language",
    switchTo: "Switch language to {lang}",
  },
  placeholder: {
    phone: "Phone number coming soon",
    whatsapp: "WhatsApp number coming soon",
    address: "Workshop address to be added",
    hours: "Business hours to be added",
  },
  wa: {
    general: "Hello {brand}, I'd like to enquire about your services.",
    interested: "Hello {brand}, I'm interested in: {topic}. Could you share more details?",
    form: "Hello {brand}, I have an enquiry.\n\nName: {name}\nPhone: {phone}\nService: {service}\nRequirement: {message}",
  },
  nav: {
    home: "Home",
    services: "Services",
    work: "Our Work",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Site menu",
    backToTop: "{brand} — back to top",
  },
  hero: {
    tag1: "Steel Almirahs & Metalwork",
    tag2: "Agricultural Machinery",
    lines: [
      [{ text: "Built with " }, { text: "Strength.", hot: true }],
      [{ text: "Restored with " }, { text: "Skill.", hot: true }],
    ],
    full: "Built with Strength. Restored with Skill.",
    description:
      "From custom-built metal almirahs to dependable agricultural machinery repairs, we deliver practical solutions built around strength, quality and craftsmanship.",
    ctaServices: "Explore Our Services",
    ctaWhatsapp: "Contact on WhatsApp",
    scroll: "Scroll",
    scrollLabel: "Scroll to services",
    frameLeft: "N 21°13′ / WORKSHOP",
    frameRight: "FIG. 01 — FABRICATION BAY",
  },
  services: {
    label: "What we do",
    title1: "Two Specialities.",
    title2: "One Commitment to Quality.",
    intro:
      "Steel almirahs for your home and repairs for your farm machinery — two services from one local workshop. Whether you need something made new or brought back to work, the same hands and standards apply.",
    panels: [
      {
        title: "Steel Almirahs & Metal Work",
        description:
          "New steel almirahs, custom sizes and repairs for your home — plus everyday household metal fabrication and welding.",
        items: [
          "New Steel Almirah Making",
          "Custom Almirah Fabrication",
          "Almirah Repair & Maintenance",
          "Lock, Handle & Hinge Repair",
          "Household Metal Fabrication",
        ],
        cta: "Explore Almirah Work",
      },
      {
        title: "Agricultural Machinery",
        description: "Practical repair and restoration services to keep agricultural equipment working reliably.",
        items: [
          "Agricultural Machinery Repair",
          "Farming Equipment Maintenance",
          "Metal Component Restoration",
          "Machinery Part Fabrication",
          "General Mechanical Repairs",
        ],
        cta: "Explore Machinery Services",
      },
    ],
  },
  almirah: {
    label: "Steel almirahs & metal work",
    titleA: "Strong & Reliable ",
    titleHot: "Almirahs",
    titleB: " for Your Home.",
    intro:
      "From new steel almirahs to repairing your old cupboards, we provide practical metalwork solutions made to suit your home and everyday needs.",
    services: [
      {
        title: "New Steel Almirah Making",
        description: "Sturdy steel almirahs for the bedroom, kitchen or store room, made in our workshop.",
        topic: "New Steel Almirah",
      },
      {
        title: "Custom Almirah Fabrication",
        description: "Made to the height, width and shelf layout that suits your room and your family.",
        topic: "Custom-Size Almirah",
      },
      {
        title: "Almirah Repair & Maintenance",
        description: "Bent doors, rusted panels, loose frames and worn-out shelves set right again.",
        topic: "Almirah Repair",
      },
      {
        title: "Lock, Handle & Hinge Repair",
        description: "Stuck locks, broken handles and sagging doors fixed or replaced.",
        topic: "Lock / Handle / Hinge Repair",
      },
      {
        title: "Household Metal Fabrication",
        description: "Gates, grills, stands, racks and small welding jobs for the home.",
        topic: "Household Metal Fabrication",
      },
    ],
    promptTitle: "Have an old almirah that needs attention, or want a new one in your size?",
    promptBody: "Send us a photo on WhatsApp and tell us what you need.",
    cta: "Ask About an Almirah",
    ctaTopic: "Steel almirah — new or repair",
    fromWorkshop: "From the workshop",
    tiles: [
      {
        title: "Repairing Old Almirahs",
        description: "Re-welding joints, straightening doors and treating rust so a trusted almirah lasts longer.",
        topic: "Almirah Repair",
      },
      { title: "Custom Sheet & Frame Work", description: "Panels and frames cut and welded to the size you need.", topic: "Custom-Size Almirah" },
      { title: "Locks & Fittings", description: "New locks, handles and hinges fitted properly.", topic: "Lock / Handle / Hinge Repair" },
      { title: "Small Welding Jobs", description: "Everyday household metalwork, done neatly.", topic: "Household Metal Fabrication" },
    ],
    stockNote: "Workshop photos shown are illustrative stock imagery until our own photos are added",
    blueprint: {
      sheet: "DWG — ALM/01 · Front elevation",
      notToScale: "Not to scale",
      groupLabel: "Almirah layout",
      yourSize: "YOUR SIZE",
      drawingLabel: "Line drawing of a {variant} household steel almirah",
      variants: [
        { label: "2-Door", caption: "The classic household almirah — hanging space, shelves and an inner locker." },
        { label: "3-Door", caption: "Extra width for larger families — more shelves and more hanging space." },
        { label: "Custom Size", caption: "Height, width and shelf layout planned around your room and needs." },
      ],
    },
  },
  machinery: {
    label: "Agricultural machinery",
    titleA: "Keeping Your Farm Equipment ",
    titleHot: "Ready for Work.",
    intro:
      "When a machine stops, work stops. We focus on practical repairs, sensible maintenance and fabricated parts that get tractors and implements back into the field.",
    cta: "Enquire on WhatsApp",
    ctaTopic: "Agricultural machinery repair",
    askAbout: "Ask about this",
    askAboutLabel: "Ask about {item}",
    cards: [
      {
        title: "Tractor & Implement Repair",
        description: "Rotavators, tillers and other tractor implements repaired so your machine is back in the field.",
        topic: "Tractor / Implement Repair",
      },
      {
        title: "Implement Maintenance",
        description: "Servicing of ploughs, cultivators, rotavators and other attachments before the season.",
        topic: "Implement Maintenance",
      },
      {
        title: "Component Restoration",
        description: "Worn or damaged metal components cleaned, rebuilt and reinforced where practical.",
        topic: "Component Restoration",
      },
      {
        title: "Part Fabrication",
        description: "Brackets, mounts and replacement metal parts fabricated when originals are hard to find.",
        topic: "Machinery Part Fabrication",
      },
    ],
    restoreLabel: "Restoration",
    restoreTitle: "Worn parts, given another season.",
    restoreBody:
      "Not every damaged component needs replacing. Where it makes practical sense, worn and rusted metal parts can be cleaned, rebuilt and reinforced — often saving time waiting for spares.",
    restoreHint: "Drag the slider to compare",
    restoreNote: "Illustrative comparison — stock imagery, not a customer project",
    before: "Before",
    after: "After",
    sliderLabel: "Comparison slider: move to reveal before or after",
  },
  why: {
    label: "Why choose us",
    titleA: "Craft over ",
    titleHot: "shortcuts.",
    intro: "What we focus on in every job, whether it's a new almirah or a tractor part that needs fixing.",
    items: [
      {
        title: "Customised Solutions",
        description: "Sizes, layouts and fittings planned around your space and use — not a one-size catalogue.",
      },
      {
        title: "Practical Repair Expertise",
        description: "Hands-on problem solving focused on getting equipment working again, sensibly.",
      },
      {
        title: "Focus on Durable Workmanship",
        description: "Proper welds, solid joints and finishes chosen to stand up to daily use.",
      },
      {
        title: "Personal Customer Attention",
        description: "You speak directly with the people doing the work, from first visit to delivery.",
      },
      {
        title: "Fabrication & Repair Under One Roof",
        description: "Build new, fix old or fabricate a missing part — all handled in the same workshop.",
      },
    ],
  },
  process: {
    label: "How we work",
    title: "Four steps, no surprises.",
    intro: "A simple, transparent way of working — from your first message to the moment the job is handed back.",
    stage: "Stage {n} / 4",
    steps: [
      {
        title: "Tell Us What You Need",
        description: "Call, WhatsApp or visit the workshop with your requirement, photos or the machine itself.",
      },
      {
        title: "Inspection & Discussion",
        description: "We look at the job, discuss options, materials and timing, and agree on the approach together.",
      },
      {
        title: "Fabrication or Repair",
        description: "The work is carried out in our workshop with attention to fit, strength and finish.",
      },
      {
        title: "Final Review & Delivery",
        description: "We check the result with you before handover, so it works the way you need it to.",
      },
    ],
  },
  gallery: {
    label: "Project gallery",
    titleA: "Our ",
    titleHot: "Work.",
    intro: "A look at the kind of fabrication and repair work we take on.",
    introNote: "Images shown are illustrative samples until our own project photographs are added.",
    filterLabel: "Filter projects by category",
    categories: {
      all: "All Work",
      almirahs: "Metal Almirahs",
      fabrication: "Fabrication",
      machinery: "Machinery Repair",
      restoration: "Restoration",
    },
    viewImage: "View image: {title} ({category})",
    items: {
      g1: { title: "Almirah Frame Welding", description: "Illustrative sample: welding a steel almirah frame." },
      g2: { title: "Worn Hinge Replacement", description: "Illustrative sample: rusted hinge before replacement." },
      g3: { title: "Door Panel Welding", description: "Illustrative sample: welding a steel door panel." },
      g4: { title: "Grinding a Joint", description: "Illustrative sample: smoothing a welded joint." },
      g5: { title: "Arc Welding", description: "Illustrative sample: arc welding a joint." },
      g6: { title: "Bar Cutting", description: "Illustrative sample: cutting steel bar to size." },
      g7: { title: "Tractor Service", description: "Illustrative sample: tractor brought in for service." },
      g8: { title: "Rotavator Check", description: "Illustrative sample: rotavator after maintenance." },
      g9: { title: "Component Fitting", description: "Illustrative sample: fitting a reworked component." },
      g10: { title: "Machine Overhaul", description: "Illustrative sample: overhauling a machine assembly." },
      g11: { title: "Rusted Part", description: "Illustrative sample: rusted metal part before restoration." },
      g12: { title: "Gear Assembly", description: "Illustrative sample: aged gear assembly for rebuild." },
      g13: { title: "Corner Joint Welding", description: "Illustrative sample: welding an almirah corner joint." },
      g14: { title: "Field Ready", description: "Illustrative sample: tractor back at work." },
    },
    lightbox: {
      label: "{title} — image {n} of {total}",
      close: "Close gallery",
      prev: "Previous image",
      next: "Next image",
    },
  },
  about: {
    label: "About the workshop",
    titleA: "Built on Skill. ",
    titleB: "Driven by Practical Engineering.",
    fig: "FIG. 07 — THE WORKSHOP",
    p1: "We're a local workshop{inCity} with two specialities. On one side, we make steel almirahs and household cupboards — in standard or custom sizes — and repair old ones, from bent doors to broken locks and hinges. On the other, we repair and maintain agricultural machinery and fabricate the parts that keep it running.",
    inCity: " in {city}",
    p2: "Both come down to the same thing: understanding how metal and machines are meant to work, and doing the job properly. We prefer honest advice over upselling, and solutions that are useful and dependable rather than complicated.",
    established: "Established",
    col1Title: "Almirahs & Metalwork",
    col1Body: "New almirahs, custom sizes, almirah repair & household metalwork.",
    col2Title: "Agri-Engineering",
    col2Body: "Machinery repair, maintenance & part fabrication.",
  },
  contact: {
    label: "Contact",
    titleA: "Have a Project or Machine That Needs ",
    titleHot: "Attention?",
    intro:
      "Message us on WhatsApp, give us a call, or send the form. Photos of the item or machine help us understand the job faster.",
    phone: "Phone",
    whatsapp: "WhatsApp",
    workshop: "Workshop",
    hours: "Hours",
    hoursValue: "Opens 10:00 AM",
    maps: "Get directions on Google Maps",
  },
  form: {
    label: "Enquiry form",
    name: "Name",
    phone: "Phone number",
    service: "Service required",
    message: "Describe your requirement",
    services: ["Metal Almirah", "Fabrication", "Machinery Repair", "Other"],
    note: "Submitting opens WhatsApp with your details filled in — nothing is stored on this website.",
    submit: "Send Enquiry",
    errors: {
      name: "Please enter your name.",
      phone: "Please enter a valid phone number (10 digits).",
      service: "Please choose a service.",
      message: "Please describe your requirement (at least 10 characters).",
    },
    sentTitle: "Your message is ready in WhatsApp.",
    sentTitleNoWa: "Thank you — enquiry prepared.",
    sentBody: "Just press send in WhatsApp and we'll get back to you. If WhatsApp didn't open, use the button below.",
    sentBodyNoWa:
      "Online enquiries will be enabled once our WhatsApp number is added. Please call or visit the workshop in the meantime.",
    openWhatsapp: "Open WhatsApp",
    another: "Send another enquiry",
  },
  footer: {
    description:
      "New steel almirahs, custom sizes and almirah repair for your home, alongside practical repair and maintenance of agricultural machinery — all from one local workshop{inCity}.",
    navigate: "Navigate",
    services: "Services",
    contact: "Contact",
    tel: "Tel",
    wa: "WA",
    addr: "Addr",
    rights: "All rights reserved.",
    photoNote: "Photos marked “Our workshop” are our own · others are illustrative stock",
  },
  notFound: {
    error: "Error 404",
    title: "This part isn't in the workshop.",
    back: "Back to home",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends boolean
    ? boolean
    : T extends readonly (infer U)[]
      ? Widen<U>[]
      : T extends object
        ? { [K in keyof T]: Widen<T[K]> }
        : T;

export type Dictionary = Widen<typeof en>;
