/**
 * ─────────────────────────────────────────────────────────────
 *  IMAGE CONFIGURATION — every photograph on the site lives here.
 *  Real workshop photos live in /public/images/workshop (real: true).
 *  Everything else is illustrative stock (Pexels licence). Replace
 *  `src` with real workshop photos (e.g. "/images/almirah-01.jpg"
 *  placed in /public/images) — nothing else needs to change.
 *  `position` = CSS object-position focal point for responsive crops.
 * ─────────────────────────────────────────────────────────────
 */

export type SiteImage = {
  src: string;
  alt: string;
  position?: string;
  credit?: string;
  /** true = actual photo of our workshop (shown with an "Our workshop" tag). */
  real?: boolean;
};

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;

export const images = {
  hero: {
    src: pexels(30384144),
    alt: "Welder in protective gear fusing steel as bright sparks fly across a dark workshop",
    position: "60% 50%",
  },

  // Services intro
  serviceMetal: {
    src: pexels(15332313),
    alt: "Fabricator grinding a steel part on a bench grinder inside a busy metal workshop",
    position: "55% 50%",
  },
  serviceMachinery: {
    src: pexels(9213716),
    alt: "Mechanic working on the engine and wheel assembly of a tractor in a workshop",
    position: "50% 50%",
  },

  // Almirah & household metalwork section.
  // NOTE: no lawful stock photo of a real Indian steel almirah was found, so the
  // almirah itself is shown as an original line drawing (AlmirahBlueprint).
  // Replace these with the workshop's own photos first.
  almirahFabrication: {
    src: pexels(28852845),
    alt: "Welder joining steel sheet panels outside a small local workshop",
    position: "50% 55%",
  },
  almirahRepair: {
    src: pexels(4305372),
    alt: "Metalworker in a blue shirt welding a repair, sparks on the workshop floor",
    position: "45% 55%",
  },
  almirahLock: {
    src: pexels(13963754),
    alt: "Close view of a lock fitted into a steel door",
    position: "45% 50%",
  },
  householdFabrication: {
    src: pexels(15209789),
    alt: "Welder working on a small metal job at a workshop bench",
    position: "60% 45%",
  },

  // Machinery showcase
  machineryBand: {
    src: pexels(41098872),
    alt: "Tractor with a rotary tiller working a farm field as egrets gather behind it",
    position: "60% 60%",
  },
  tractor: {
    src: "/images/workshop/rotavator.jpg",
    alt: "Orange rotavator coupled to a tractor's PTO shaft and three-point linkage",
    position: "45% 50%",
    real: true,
  },
  implement: {
    src: "/images/workshop/new-rotavators.jpg",
    alt: "New orange rotavators, still in protective wrap, lined up at the workshop",
    position: "50% 55%",
    real: true,
  },
  engineParts: {
    src: "/images/workshop/spare-parts.jpg",
    alt: "Shelves of agricultural machinery parts — gears, flanges, bushes and couplings — in the workshop store",
    position: "45% 50%",
    real: true,
  },
  mechanicalRepair: {
    src: pexels(7564871),
    alt: "Hands using a wrench to repair a mechanical engine assembly",
    position: "50% 50%",
  },
  technician: {
    src: pexels(18328333),
    alt: "Technician kneeling beside machinery with an open toolkit",
    position: "50% 35%",
  },

  // Before / after comparison (illustrative)
  before: {
    src: pexels(6156589),
    alt: "Worn, rusted gear wheel before restoration",
    position: "50% 50%",
  },
  after: {
    src: pexels(28752152),
    alt: "Clean, restored gears and machined parts laid out after restoration",
    position: "50% 50%",
  },

  // Why us / about
  toolWall: {
    src: pexels(30390964),
    alt: "Spanners and wrenches neatly organised on a steel tool board",
    position: "50% 50%",
  },
  aboutMain: {
    src: "/images/workshop/shop-front.jpg",
    alt: "The workshop entrance at night, with new rotavators lined up outside and parts shelves inside",
    position: "58% 50%",
    real: true,
  },
  aboutDetail: {
    src: pexels(1432112),
    alt: "Black and white portrait of a welder at work with sparks around the torch",
    position: "50% 40%",
  },
} satisfies Record<string, SiteImage>;

/** Gallery images — each is used only here (no repeats elsewhere). */
export const galleryImages = {
  g1: { src: pexels(5846247), alt: "Welder joining a steel frame in a workshop" },
  g2: { src: pexels(7794449), alt: "Rusted metal hinge in need of replacement" },
  g3: { src: pexels(13296053), alt: "Welding a curved steel sheet panel with sparks" },
  g4: { src: pexels(34204856), alt: "Fabricator grinding a steel beam on a workbench" },
  g5: { src: pexels(30768944), alt: "Welder working under a hood with bright arc light" },
  g6: { src: pexels(4315560), alt: "Angle grinder cutting a steel bar with sparks" },
  g7: { src: pexels(20445171), alt: "Blue tractor parked on a farm with farmers nearby" },
  g8: { src: pexels(41077829), alt: "Green tractor tilling a field with a rotavator" },
  g9: { src: pexels(3855483), alt: "Mechanic fitting a metal component at a workbench" },
  g10: { src: pexels(35290678), alt: "Technician repairing an industrial machine" },
  g11: { src: pexels(3066795), alt: "Rust-covered machine housing awaiting restoration" },
  g12: { src: pexels(11833044), alt: "Close view of aged mechanical gear assembly" },
  g13: { src: pexels(9729626), alt: "Close-up of a welder working on a metal joint" },
  g14: { src: pexels(14126856), alt: "Tractor working a farm field at dusk" },
} satisfies Record<string, SiteImage>;
