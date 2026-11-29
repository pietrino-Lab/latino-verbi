# Piano di lavoro

Una fase per sessione. A fine fase scrivi `/clear` e passa alla successiva.

---

## Fase 0: Setup e prima pubblicazione
- [x] Inizializzare git e il progetto Vite + React + TypeScript, con Vitest configurato
- [x] Creare la struttura di cartelle descritta in `CLAUDE.md`
- [x] Creare il repository GitHub (chiedere a Pietro il nome e se pubblico o privato; se `gh` non è installato o configurato, guidarlo passo passo)
- [x] Workflow GitHub Actions che pubblica su GitHub Pages a ogni push su `main`
- [x] Pagina provvisoria "In costruzione" online

**Fatto quando:** Pietro apre il link dal telefono e vede la pagina.

---

## Fase 1: Motore dei verbi (niente interfaccia)
- [x] Tipi TypeScript per verbi, forme e analisi (persona, numero, modo, tempo, diatesi)
- [x] Validazione di `data/verbi.json`: segnala paradigmi incompleti o incoerenti con la coniugazione indicata
- [x] Generatore per le coniugazioni 1, 2, 3, 3-io, 4 (tutte le forme elencate in `CLAUDE.md`)
- [x] Irregolari: `sum`, `absum`, `prosum`, `possum`, `eo`, `fero`, `volo`, `nolo`, passivo di `facio` (`fio`)
- [x] Rispetto di `passivo: false` e del supino `null`; varianti accettate
- [x] Test con fixture da Wiktionary per: `amo`, `habeo`, `rego`, `capio`, `audio`, `facio` (incluso il passivo), `sum`, `possum`, `eo`, `fero`, `volo`, `nolo`
- [x] Test che tutti i 50 verbi generano il numero di forme atteso, senza errori
- [x] Indice inverso forma → tutte le analisi, con test sulle ambigue (`regam`, `audiam`, `amaveris`)
- [x] Comando `npm run tabella -- <verbo>` che scrive `tabelle/<verbo>.md` con tutte le forme, per il controllo a campione di Pietro

**Fatto quando:** tutti i test sono verdi e Pietro ha controllato le tabelle di almeno 3 verbi.

---

## Fase 2: Interfaccia di base
- [x] Home: titolo, una card per modulo (Verbi attivo, Sostantivi "in arrivo")
- [x] Pagina Verbi: scelta dell'esercizio (Produzione, Riconoscimento, Traduzione "in arrivo")
- [x] Impostazioni della sessione: coniugazioni, verbi (tutti o selezione), modi, tempi, diatesi, numero di domande (10 / 20 / 30)
- [x] Navigazione avanti/indietro funzionante e layout mobile-first

**Fatto quando:** da telefono si arriva dalla home alle impostazioni e si torna indietro senza problemi.

---

## Fase 3: Esercizio di produzione
- [ ] Domanda, ad es. "rego (reggere): 3ª pers. plurale, congiuntivo imperfetto, passivo"
- [ ] Campo di testo, invio anche con Enter, controllo con la normalizzazione di `CLAUDE.md`
- [ ] Feedback: giusto/sbagliato, forma corretta e tabella completa del tempo con la riga evidenziata
- [ ] Riepilogo a fine sessione: punteggio e lista degli errori
- [ ] Test sul controllo risposte: maiuscole, macron, varianti, generi delle perifrastiche

**Fatto quando:** Pietro completa una sessione di 10 domande dal telefono.

---

## Fase 4: Esercizio di riconoscimento
- [ ] Mostra una forma; l'utente sceglie persona, numero, modo, tempo e diatesi da menu
- [ ] Le forme proposte rispettano le impostazioni scelte
- [ ] Qualsiasi analisi valida è corretta; nella correzione si mostrano tutte le analisi possibili
- [ ] Stesso riepilogo di fine sessione della Fase 3

**Fatto quando:** Pietro completa una sessione, inclusa almeno una forma ambigua, e la correzione è chiara.

---

## Fase 5: Progressi e ripasso
- [ ] Salvataggio in `localStorage`: storico delle sessioni, percentuale di risposte giuste per tempo/modo, errori
- [ ] "Ripassa i tuoi errori": sessione composta dalle forme sbagliate
- [ ] Pagina statistiche semplice
- [ ] Pulsante "Azzera progressi" con conferma

**Fatto quando:** chiudendo e riaprendo il sito, i progressi sono ancora lì.

---

## Fase 6: Rifinitura e prova con studenti
- [ ] Verifica su telefono, tablet e computer; accessibilità di base (contrasto, dimensione del testo, uso da tastiera)
- [ ] Pagina "Come funziona" breve
- [ ] Far provare il sito a 2-3 studenti e raccogliere il feedback in `FEEDBACK.md`

**Fatto quando:** il feedback è raccolto e i problemi principali sono sistemati.

---

## Futuro (NON fare ora)
- Imperativo, infiniti, participi, gerundio, gerundivo, supino
- Traduzione latino → italiano: serve un coniugatore italiano con gli irregolari; per il perfetto accettare sia il passato remoto sia il passato prossimo
- Modulo Sostantivi
- Altri verbi: composti dalla lista (recipio, pervenio, refero, redeo, compono…) e deponenti
- Difettivi e impersonali (coepi, inquam, aio, licet, oportet)
