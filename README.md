# chirchiano.it

Pagina personale di Emiliano Chirchiano: HTML statico, un foglio di stile, uno script minimo. Nessuna libreria esterna, nessun cookie, nessuna statistica.

## Struttura

```
index.html            versione italiana (/)
en/index.html         versione inglese (/en/)
assets/style.css      stile unico, tema chiaro/scuro dal sistema
assets/main.js        email ricomposta e memoria della lingua scelta
assets/fonts/         Newsreader e IBM Plex (licenza OFL, file inclusi)
assets/img/           ritratto e copertine
assets/og-it.png      anteprima per i social (IT)
assets/og-en.png      anteprima per i social (EN)
assets/favicon.svg
robots.txt, sitemap.xml
```

## Pubblicazione su Tophost

1. Pannello Tophost → accesso FTP (o file manager web).
2. Caricare tutto il contenuto di questa cartella nella cartella pubblica del dominio, mantenendo le sottocartelle `en/` e `assets/`.
3. Se il pannello ha l'opzione per forzare HTTPS, attivarla.

## Aggiornare i contenuti

I testi stanno direttamente nei due file HTML: ogni modifica va fatta in entrambi (`index.html` e `en/index.html`).
Per cambiare foto o copertine basta sostituire i file in `assets/img/` mantenendo lo stesso nome.

Lingua: al primo accesso a `/` chi ha il browser in una lingua diversa dall'italiano va su `/en/`; dopo un clic sul selettore IT/EN vale la scelta fatta.
