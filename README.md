# BHaY

Statická stránka nezávislej odevnej značky **BHaY**. Jeden človek ručne prerába
každý kus — custom denim, ručná potlač, maľované tenisky — takže **každý kus
existuje iba raz**. Stránka nemá košík ani platbu: ukáže kusy a ich miery,
objednávka prebehne cez Instagram DM.

Jazyk rozhrania: slovenčina.

**Live:** https://mqqikq.github.io/bhay/

## Stack

- Čisté HTML + CSS + JS, bez frameworkov, bez build kroku.
- Karty kusov sa renderujú na klientovi z `data/items.json`.
- Hosting: GitHub Pages.

## Stránky

- `/` — domov / katalóg (mriežka + filtre)
- `kus.html#<lot>` — detail kusu (galéria, miery, tlačidlo na objednávku)
- `ako-merat.html` — ako merať
- `o-znacke.html` — o značke
- `pristupnost.html` — prístupnosť

## Štruktúra

```
index.html, kus.html, …     stránky
css/style.css               dizajnový systém + responzivita
js/app.js                   spoločná hlavička/menu/päta + logika stránok
data/items.json             zdroj pravdy pre katalóg
images/                     fotky (images/lot-0X/…)
tools/new-item.html         lokálny formulár na pridanie kusu
static/admin/               Decap CMS (voliteľné)
```

## Lokálny náhľad

Ľubovoľný statický server, napr.:

```
npx serve .
```

Pridávanie kusov a nasadenie: pozri `DEPLOY.md`.
