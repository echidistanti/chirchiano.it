# chirchiano.it

Pagina personale di Emiliano Chirchiano: HTML statico, un foglio di stile, uno script minimo. Nessuna libreria esterna, nessun cookie, nessuna statistica.

## Struttura

```
index.html            versione italiana (/)
en/index.html         versione inglese (/en/)
assets/style.css      stile unico, tema chiaro/scuro dal sistema
assets/main.js        email ricomposta, memoria della lingua scelta, avvio dei movimenti
assets/fonts/         Inter (licenza OFL, file incluso)
assets/img/           ritratto, copertine, mappa di Napoli (© OpenStreetMap) e sfondo-muro.jpg (foto di Kate Kopteva su Unsplash, licenza Unsplash)
assets/og-it.png      anteprima per i social (IT)
assets/og-en.png      anteprima per i social (EN)
assets/favicon.svg
robots.txt, sitemap.xml
```

## Pubblicazione

Il sito è pubblicato con GitHub Pages dal ramo `main` (cartella principale): ogni push su `main` va online in un paio di minuti.
Il file `CNAME` contiene il dominio personalizzato (`www.chirchiano.it`); `.nojekyll` fa servire i file così come sono.

Il dominio resta registrato su Tophost, dove si gestisce il DNS:
- `@` → record A 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 e i quattro AAAA 2606:50c0:8000::153 … 2606:50c0:8003::153
- `www` → CNAME `echidistanti.github.io`
- i record MX, quelli per la posta e i TXT di verifica (Google, GitHub) non vanno toccati.

## Aggiornare i contenuti

I testi stanno direttamente nei due file HTML: ogni modifica va fatta in entrambi (`index.html` e `en/index.html`).
Per cambiare foto o copertine basta sostituire i file in `assets/img/` mantenendo lo stesso nome.

Lingua: al primo accesso a `/` chi ha il browser in una lingua diversa dall'italiano va su `/en/`; dopo un clic sul selettore IT/EN vale la scelta fatta.

## Movimenti

Ogni tessera ha un gesto breve che parte quando entra nello schermo e si ripete al passaggio del mouse; copertine, fogli e mappa seguono lo scroll.
Lo stile è in fondo a `assets/style.css` (sezione "movimenti"), l'avvio in `assets/main.js`. I loghi ufficiali restano fermi.
Con "riduci movimento" attivo nel sistema, o senza JavaScript, la pagina è ferma e completa.

Se si modifica `style.css` o `main.js`, va cambiato anche il codice dopo `?v=` nei due HTML, altrimenti chi torna sul sito può vedere per qualche minuto la versione vecchia.

## Loghi di terze parti

In `assets/img/loghi/` ci sono i loghi ufficiali di LinkedIn (pacchetto «[in] Logo» di brand.linkedin.com), ORCID (ORCID Brand Library) e GitHub (brand.github.com), usati così come forniti e solo come link ai profili, secondo le linee guida dei rispettivi marchi. Sono marchi dei loro titolari. ResearchGate e Academia.edu non hanno un kit ufficiale scaricabile: per loro restano icone generiche.
