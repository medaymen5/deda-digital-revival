// Final DEDA website brief, December 2026.
export const SITE = {
  name: "Maison DEDA",
  email: "maisondeda@gmail.com",
  instagram: "https://www.instagram.com/my.deda/",
  instagramHandle: "@my.deda",
  shipsFrom: "Kelibia, Tunisia",
  collection: "The Sefsari Collection",
  launch: "May 2027",
  // Set only to DEDA's verified public Fillout form URL.
  bridalFormUrl: "",
  // YouTube, Vimeo or Instagram links supplied by DEDA. Each video block stays hidden while its link is empty.
  heritageVideoUrl: "",
  savoirFaireVideoUrl: "", // Barmakli savoir-faire film
} as const;

export const NAV = [
  { to: "/collections", label: "COLLECTIONS" },
  { to: "/bridal", label: "BRIDAL COUTURE" },
  { to: "/maison", label: "THE MAISON" },
  { to: "/journal", label: "JOURNAL" },
  { to: "/contact", label: "CONTACT" },
] as const;

export const MAISON_NAV = [
  { to: "/story", label: "Our Story", text: "The origins and vision of Maison DEDA.", image: "home-deda-silhouette" },
  { to: "/heritage", label: "Tunisian Heritage", text: "The cultural references that inspire our creations.", image: "journal-costumes-traditionnels-cover" },
  { to: "/artisans", label: "Artisans & Savoir-faire", text: "The people and knowledge behind every creation.", image: "journal-nabila-hamhoum-cover" },
  { to: "/ethics", label: "Our Commitments", text: "Craftsmanship, cultural heritage and respect.", image: "journal-ethics-of-deda-2" },
] as const;
