export const siteConfig = {
  name: "Salone T’Incanto",
  tagline: "Esprimi un desiderio",
  phone: "+41 76 496 99 18",
  phoneHref: "tel:+41764969918",
  instagram: "https://www.instagram.com/salonetincanto/?hl=it",
  instagramHandle: "@salonetincanto",
  address: "Via Birreria 10, 6503 Bellinzona (Carasso), Svizzera",
  maps: "https://www.google.com/maps/search/?api=1&query=Via+Birreria+10%2C+6503+Bellinzona%2C+Svizzera",
  googleReviews: "https://www.google.com/search?q=salonetincanto+google+reviews#lrd=0x47844b0bb7e11127:0xd89da2944d0bbb4d,1,,,,",
  logoPath: "/images/logo/logo-originale.jpeg",
  images: {
    hero: "",
    homeSalon: "",
    marina: "",
    ava: "",
    contactSalon: "",
    transformations: [
      { before: "", after: "" },
      { before: "", after: "" },
      { before: "", after: "" },
    ],
  },
} as const;

export const navigation = [
  { label: "Home", to: "/" },
  { label: "Servizi", to: "/servizi" },
  { label: "Team", to: "/team" },
  { label: "Recensioni", to: "/recensioni" },
  { label: "Contatti", to: "/contatti" },
];