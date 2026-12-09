---
layout: projekt
projekt: meteostanice
permalink: /projekty/meteostanice/
title: Domácí meteostanice – živá data, historie počasí a API pro widgety
description: >-
  Web pro dvě domácí meteostanice: teplota, vlhkost, tlak, vítr a srážky živě každých 5 minut, historie od roku 2019,
  rekordy, radar ČHMÚ a JSON API pro widgety na iPhonu a Android TV. Next.js, Google BigQuery, Weather Underground.
image: /projekty/meteostanice/og.jpg
kicker: Počasí · data · API
h1: "Domácí meteostanice: počasí ze dvou stanic živě, s historií a API"
lead: >-
  Data ze dvou domácích meteostanic na jednom webu. Aktuální počasí každých 5 minut, srovnání se včerejškem,
  historie od roku 2019, rekordy a srážkový radar. Navíc API, ze kterého berou data moje widgety na iPhonu
  a domovská obrazovka Android TV boxu.
stitky: [2 stanice živě, Historie od 2019, Radar ČHMÚ, REST API pro widgety, Google BigQuery, PWA]
kategorie: UtilitiesApplication
os: Web, iOS (PWA), Android (PWA)
chces: meteostanici
ukazka: https://smarthome-puce.vercel.app/
ukazka_text: Otevřít web meteostanice
klicova_slova: [domácí meteostanice, meteostanice web, Weather Underground API, Google BigQuery počasí, widget počasí iPhone, Android TV widget počasí, radar ČHMÚ, Next.js dashboard počasí, Mníšek pod Brdy počasí, Stříbrná Skalice počasí]
en: >-
  A web dashboard for two personal weather stations near Prague (Mníšek pod Brdy and Stříbrná Skalice). Readings from
  Weather Underground are collected every 5 minutes into Google BigQuery, with history back to 2019. The Next.js site shows live
  conditions, monthly comparisons, records and the Czech weather radar, and a public JSON API feeds home-screen widgets on iPhone and Android TV.
galerie:
  - { src: /projekty/meteostanice/meteostanice-1-prehled.webp, alt: "Domácí meteostanice – aktuální počasí ze dvou stanic na desktopu a iPhonu", titulek: "Živá data.", popisek: "Obě stanice vedle sebe, srovnání se včerejškem a stav oblohy podle aktuálního počasí." }
  - { src: /projekty/meteostanice/meteostanice-2-historie.webp, alt: "Měsíční srovnání teplot s dlouhodobým průměrem a historické rekordy meteostanice", titulek: "Historie a rekordy.", popisek: "Měsíční srovnání s dlouhodobým průměrem a rekordy obou stanic od roku 2019." }
  - { src: /projekty/meteostanice/meteostanice-3-radar-api.webp, alt: "Srážkový radar ČHMÚ a dokumentace API meteostanice pro widgety", titulek: "Radar a API.", popisek: "Animovaný radar ČHMÚ a JSON API pro widgety na iPhonu a Android TV." }
---
## Co umí

- **Aktuální počasí ze dvou stanic** (Mníšek pod Brdy a Stříbrná Skalice): teplota, pocitová teplota, vlhkost, tlak, vítr a nárazy, srážky, sluneční záření a UV. Obě stanice jde zobrazit vedle sebe i s rozdílem hodnot.
- **Srovnání se včerejškem** ve stejný čas a denní minimum a maximum.
- **Stav oblohy a barva pozadí** podle denní doby a aktuálního počasí (Open-Meteo), ikony v několika stylech.
- **Měsíční srovnání**: denní teploty, vítr a srážky v měsíci proti dlouhodobému průměru.
- **Historická data**: grafy za libovolné období s filtrem podle stanice.
- **Historické rekordy**: nejvyšší a nejnižší teplota, nárazy větru, tlak, srážky a sluneční záření.
- **Radar ČHMÚ**: animovaný srážkový radar nad mapou (OpenStreetMap, tmavá, světlá, satelitní).
- **Přizpůsobení**: které grafy se zobrazí, jejich typ a barvy stanic jde nastavit přímo na webu.
- **Liquid Glass design**, tmavý i světlý režim a instalace na plochu jako PWA.

## API pro widgety

Web má jednoduché JSON API. Z něj si data berou widgety na iPhonu a domovská obrazovka Android TV boxu, takže aktuální teplotu vidím, i když web vůbec neotevřu.

```
GET /api/data?station=IMNEKP1,ISTBRN29&fields=timestamp,temperature,humidity&limit=1
```

Jde vybrat stanice, konkrétní veličiny, časové období, počet záznamů a řazení. Dokumentace s příklady je přímo na webu.

## Jak to funguje

1. **Sběr dat:** každých 5 minut se z **Weather Underground API** stáhnou aktuální měření obou stanic. Sběr běží v **Google Cloud Run** a spouští ho **Cloud Scheduler**.
2. **Úložiště:** měření se zapisují do **Google BigQuery** (tabulka dělená po dnech). Historie od roku 2019 je naimportovaná z exportů a každý nový záznam se navíc zálohuje do **Cloud Storage**, takže tabulka jde kdykoli obnovit.
3. **Web:** **Next.js** na **Vercelu** čte data z BigQuery na serveru a obnovuje je každých 5 minut. Stav oblohy doplňuje **Open-Meteo**, radar je z otevřených dat **ČHMÚ**.

## Technologie

| Vrstva | Použito |
|---|---|
| Web | Next.js 14 (App Router), React, TypeScript, Tailwind CSS |
| Grafy a mapy | Recharts, Leaflet, dnd-kit (řazení bloků), react-colorful |
| Data | Google BigQuery, Cloud Run, Cloud Scheduler, Cloud Storage |
| Zdroje | Weather Underground API, Open-Meteo, radar ČHMÚ |
| Hosting | Vercel |
