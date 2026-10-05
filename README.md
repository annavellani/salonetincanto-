# Salone T’Incanto

Sito responsive in React, TypeScript e Vite per il salone a Bellinzona. Le fotografie non sono incluse: le aree immagine sono placeholder neutri e supportano `object-fit: cover`. Nessun prezzo viene mostrato.

## Avvio e build

- `npm install` installa le dipendenze.
- `npm run dev` avvia il sito in sviluppo.
- `npm run build` crea la versione di produzione in `dist/` e verifica i tipi TypeScript.
- `npm run preview` serve localmente la build per controllarla prima della pubblicazione.
- `npm run lint` esegue ESLint.

## Contenuti e configurazione

- Dati generali, collegamenti, contatti e percorsi immagini: `src/data/siteConfig.ts`.
- Servizi e trattamenti: `src/data/services.ts`.
- Statistiche, valori e competenze: `src/data/home.ts`.
- Biografie team: `src/data/team.ts`.
- Recensioni placeholder e trasformazioni: `src/data/reviews.ts`.
- Colori e font: `src/styles/variables.css`; layout e breakpoint: `src/styles/global.css`.

Per aggiungere recensioni reali, sostituisci i tre record placeholder in `src/data/reviews.ts` con testo e nome autorizzati. Le recensioni attuali sono chiaramente indicate come segnaposto.

## Logo e fotografie

Il logo originale a colori è già installato in `public/images/logo/logo-originale.jpeg` e configurato in `src/data/siteConfig.ts`. Le directory `public/images/hero`, `salon`, `team` e `transformations` sono predisposte per le fotografie future.

Aggiungi le fotografie alle rispettive directory e compila i percorsi in `siteConfig.ts`: `hero`, `homeSalon`, `marina`, `ava`, `contactSalon` e le coppie `transformations[].before` / `transformations[].after`. Un percorso vuoto mostra il placeholder neutro. Le immagini future vengono ritagliate con `object-fit: cover`; non serve cambiare i componenti.

## Pubblicazione

Esegui `npm run build` e pubblica il contenuto di `dist/` su un hosting statico che supporti il fallback SPA verso `index.html` per le rotte `/servizi`, `/team`, `/recensioni` e `/contatti`. Non è richiesto un server applicativo.
