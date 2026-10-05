import { Award, Heart, Scissors, Sparkles, Star, Users, type LucideIcon } from "lucide-react";

export const statistics: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "9+", label: "Anni di esperienza", icon: Scissors },
  { value: "4.9/5", label: "Valutazione Google", icon: Star },
  { value: "10+", label: "Trattamenti specifici", icon: Sparkles },
  { value: "30+", label: "Servizi disponibili", icon: Award },
  { value: "300+", label: "Clienti soddisfatti", icon: Users },
  { value: "80%", label: "Clienti che ritornano", icon: Heart },
];

export const values = [
  { title: "Consulenza personalizzata", icon: Heart, text: "Ogni persona è unica. Ascoltiamo i tuoi desideri e analizziamo le esigenze dei tuoi capelli per proporti un percorso di bellezza davvero su misura." },
  { title: "Professionalità", icon: Award, text: "Selezioniamo con cura tecniche, trattamenti e prodotti professionali, scegliendo ciò che valorizza e rispetta al meglio ogni tipologia di capello." },
  { title: "Attenzione al cliente", icon: Sparkles, text: "Vogliamo che ogni visita sia un momento tutto tuo: un’esperienza rilassante, in cui sentirti ascoltata, coccolata e completamente a tuo agio." },
];

export const credentials = [
  { title: "AFC Parrucchiere", text: "Formazione professionale certificata." },
  { title: "Airtouch e colorazione", text: "Specializzazione nelle tecniche di schiaritura e colorazione." },
  { title: "Capelli ricci e mossi", text: "Tecniche dedicate alla valorizzazione delle texture naturali." },
  { title: "Formazione apprendisti", text: "Impegno nella crescita professionale delle nuove generazioni." },
  { title: "Collaborazione con CISA", text: "Collaborazione professionale come hairstylist per la realizzazione di un cortometraggio dedicato al mondo dei capelli." },
];