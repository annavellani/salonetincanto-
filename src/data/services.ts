export const serviceCategories = [
  { id: "donna", title: "Donna", icon: "woman", services: ["Piega", "Taglio", "Taglio punte", "Trattamenti specifici", "Colore base", "Colore lunghezze", "Semipermanente", "Tonalizzante", "Airtouch", "Balayage", "Mèches", "Nanoplastia"] },
  { id: "uomo", title: "Uomo", icon: "man", services: ["Taglio", "Barba", "Sopracciglia", "Taglio ragazzo", "Taglio bambino", "Trattamenti specifici", "Taglio promozionale (ogni due settimane, su appuntamento fisso)"] },
  { id: "bambino", title: "Bambino", icon: "child", services: ["Taglio bambino"] },
] as const;

export const specificTreatments = [
  "Laminazione", "Botox capillare", "Trattamento idratante", "Trattamento disciplinante", "Trattamento nutritivo", "Trattamento anti-crespo", "Trattamento anti-caduta", "Trattamento anti-forfora", "Trattamento detox",
];