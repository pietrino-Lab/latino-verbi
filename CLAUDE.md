# Latino: esercizi sui verbi

## Cos'è
Web app gratuita per studenti del liceo per esercitarsi sulla coniugazione dei verbi latini. Si apre da un link su qualsiasi dispositivo (computer, tablet, telefono), senza login e senza installare niente.

## Chi la sviluppa
Pietro non programma: capisce la logica, ma non scrive codice. Quindi:
- prima di modificare qualcosa, spiega in poche righe e in italiano semplice cosa farai e perché;
- alla fine di ogni fase, riassumi cosa è cambiato e come può verificarlo lui (cosa aprire, cosa cliccare);
- non aggiungere librerie o servizi esterni senza chiedere;
- se una scelta non è ovvia (es. come trattare una forma ambigua), chiedi invece di decidere da solo;
- parla sempre in italiano.

## Decisioni prese (non cambiarle senza chiedere)
- **Sito statico**: niente backend, database, login, né chiamate ad API o AI durante l'uso. Il controllo delle risposte è deterministico, basato sulle forme generate.
- **Hosting**: GitHub Pages, con deploy automatico tramite GitHub Actions a ogni push su `main`.
- **Interfaccia** interamente in italiano, pensata prima per il telefono (mobile-first).
- **Progressi** salvati nel browser (`localStorage`), per dispositivo.
- **Moduli**: per ora solo **Verbi**. L'architettura deve permettere di aggiungere in futuro **Sostantivi** e altre attività senza riscrivere il resto.
- **Quantità vocaliche ignorate**: niente macron né nei dati né nelle risposte attese; se l'utente li scrive, vanno tolti prima del confronto.
- **Esercizi**, in ordine di sviluppo: 1) produzione, 2) riconoscimento. La traduzione latino → italiano è rimandata al futuro, perché richiede un coniugatore italiano.

## Stack
- Vite + React + TypeScript
- Vitest per i test
- CSS semplice (o CSS modules), senza framework pesanti; design pulito e molto leggibile
- Routing con hash (`#/verbi/...`), così funziona su GitHub Pages senza configurazioni extra

## Struttura
```
data/verbi.json          # fonte unica della lista verbi (la modifica Pietro)
src/
  core/                  # condiviso: tipi Modulo/Esercizio, normalizzazione risposte, punteggio, storage
  modules/
    verbi/
      engine/            # generatore delle forme + indice inverso forma → analisi
      exercises/         # produzione, riconoscimento
      index.ts           # registra il modulo (nome, descrizione, esercizi)
  ui/                    # home, navigazione, componenti comuni
```
Ogni modulo esporta `id`, `nome`, `descrizione` ed elenco degli esercizi: la home costruisce il menu da sola leggendo i moduli registrati.

## Regole sui dati latini (le più importanti)
1. **Mai scrivere a mano le tabelle delle forme.** Si generano dal paradigma in `data/verbi.json` con le regole delle coniugazioni (1, 2, 3, 3-io, 4). Uniche eccezioni ammesse con tabelle esplicite nel codice: gli irregolari (`sum` e composti, `possum`, `eo`, `fero`, `volo`, `nolo`) e il passivo dei tempi del presente di `facio` (`fio`).
2. **Ogni regola è coperta da test.** Le forme attese nei test (fixture) vanno prese da una fonte affidabile, come le tabelle di coniugazione di en.wiktionary.org, togliendo i macron. **Mai scritte a memoria.** Nel file di test indica la fonte e la data di consultazione.
3. Verbi con `"passivo": false`: nessuna forma passiva generata né chiesta.
4. Verbi con supino `null`: nessuna forma del perfetto passivo.
5. **Forme perifrastiche** (es. `amatus sum`): accetta tutti i generi (`amatus/amata/amatum sum`, `amati/amatae/amata sumus`). Nella correzione mostra la forma maschile.
6. **Varianti accettate** come corrette: `-ere` per `-erunt` (`amavere`), `-re` per `-ris` (`amabare`), i perfetti alternativi elencati in `varianti` (`petii`, `quaesii`, `ivi`). Nella correzione mostra la forma standard.
7. **Forme ambigue** (es. `regam` = futuro o congiuntivo presente; `amaveris` = futuro anteriore o congiuntivo perfetto): l'indice inverso restituisce tutte le analisi possibili, e nel riconoscimento ogni analisi valida conta come corretta.
8. **Normalizzazione delle risposte**: minuscole, via macron e accenti, spazi multipli ridotti a uno, spazi iniziali e finali tolti. Non equiparare u/v o i/j.

## Forme incluse per ora
- **Indicativo**: presente, imperfetto, futuro semplice, perfetto, piuccheperfetto, futuro anteriore
- **Congiuntivo**: presente, imperfetto, perfetto, piuccheperfetto
- **Diatesi**: attiva e passiva; 6 persone

Imperativo, infiniti, participi, gerundio, gerundivo e supino arrivano dopo (vedi `PLAN.md`, sezione Futuro).

## Come lavorare
- Segui `PLAN.md` **una fase alla volta**. Non anticipare lavoro delle fasi successive.
- All'inizio di una fase: leggi la fase, proponi un piano breve e aspetta l'ok di Pietro.
- Alla fine di una fase:
  1. esegui `npm test` e `npm run build`: devono passare entrambi;
  2. spunta le caselle in `PLAN.md`;
  3. fai il commit con un messaggio chiaro in italiano e il push;
  4. scrivi a Pietro cosa verificare.
- Non dichiarare finita una fase se un test fallisce.
