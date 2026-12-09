---
layout: projekt
projekt: kyckstream-tv
permalink: /projekty/kyckstream-tv/
title: KyckStream TV – Kick aplikace pro Android TV s chatem
description: >-
  Neoficiální Kick klient pro Android TV inspirovaný S0undTV: chat přes video s nastavitelnou průhledností
  a pozicí, oblíbení streameři, upozornění na živé vysílání, watchtime a záznamy se zpětným chatem.
image: /projekty/kyckstream-tv/og.jpg
kicker: Android TV · Kick
h1: "KyckStream TV: Kick na Android TV i s chatem"
lead: >-
  Když moji oblíbení streameři přešli z Twitche na Kick, na televizi mi chyběl hlavně chat. Tak vznikl
  KyckStream TV: Kick klient pro Android TV inspirovaný aplikací S0undTV, vyladěný do detailu podle toho, jak se dívám já.
stitky: [Chat přes video, Průhlednost a pozice chatu, Oblíbení streameři, Upozornění na živé vysílání, Watchtime, Přihlášení QR kódem]
kategorie: MultimediaApplication
os: Android TV
chces: KyckStream TV
klicova_slova: [Kick Android TV, Kick aplikace pro televizi, Kick chat na TV, S0undTV Kick, Kick TV app, sledování Kicku na televizi, přechod z Twitche na Kick]
en: >-
  KyckStream TV is an unofficial Kick client for Android TV inspired by S0undTV. It shows the live chat as an overlay on top of the
  stream, with adjustable style, transparency, size and position, sub badges and animated emotes. It keeps your followed channels
  and favourite streamers, notifies you when they go live, counts watchtime like the official app, signs in with a QR code and plays
  VODs with synced chat replay. Built in Kotlin with ExoPlayer, OkHttp/WebSockets and Glide. Want it? Email me and I will share the repo.
galerie:
  - { src: /projekty/kyckstream-tv/images/cover.webp, plna: /projekty/kyckstream-tv/images/cover.png, alt: "KyckStream TV – Kick klient pro Android TV s overlay chatem a nastavením", titulek: "KyckStream TV.", popisek: "Domovská obrazovka a živý stream s chatem přes video." }
  - { src: /projekty/kyckstream-tv/images/02-live-stream.webp, plna: /projekty/kyckstream-tv/images/02-live-stream.png, w: 1920, h: 1200, alt: "Živý stream z Kicku na televizi s overlay chatem, sub odznaky a animovanými emotikony", titulek: "Živý stream s overlay chatem.", popisek: "Chat přes video jako v S0undTV, se sub odznaky a animovanými emotikony." }
  - { src: /projekty/kyckstream-tv/images/03-chat-settings.webp, plna: /projekty/kyckstream-tv/images/03-chat-settings.png, w: 1920, h: 1200, alt: "Nastavení chatu na Android TV: styl, průhlednost, šířka a pozice chatu, statistiky streamu", titulek: "Plně nastavitelný chat.", popisek: "Styl, průhlednost, velikost a pozice chatu plus živé statistiky streamu a watchtime." }
  - { src: /projekty/kyckstream-tv/images/01-home.webp, plna: /projekty/kyckstream-tv/images/01-home.png, w: 1920, h: 1200, alt: "Domovská obrazovka KyckStream TV se sledovanými a oblíbenými streamery z Kicku", titulek: "Domovská obrazovka.", popisek: "Sledovaní z Kick účtu, oblíbení a top čeští streameři." }
  - { src: /projekty/kyckstream-tv/images/04-channel.webp, plna: /projekty/kyckstream-tv/images/04-channel.png, w: 1920, h: 1200, alt: "Detail Kick kanálu na Android TV s bannerem a sociálními sítěmi", titulek: "Detail kanálu.", popisek: "Banner, sociální sítě, živé vysílání a oblíbené." }
  - { src: /projekty/kyckstream-tv/images/05-vods.webp, plna: /projekty/kyckstream-tv/images/05-vods.png, w: 1920, h: 1200, alt: "Záznamy z Kicku na televizi se zpětným chatem synchronizovaným s videem", titulek: "Záznamy se zpětným chatem.", popisek: "Záznamy za 30 dní, chat synchronizovaný s videem." }
---
## Proč vznikl

Na Twitchi jsem na televizi léta používal S0undTV: chat přes video, který si nastavíte přesně podle sebe. Když se moji oblíbení streameři přesunuli na Kick, nic podobného pro Android TV neexistovalo. Oficiální aplikace chat na televizi pořádně neumí, a bez chatu to není ono. KyckStream TV tuhle mezeru zaplnil a od té doby se na Kick dívám jen přes něj.

## Co umí

**Domovská obrazovka**
- velký panel s tím nejzajímavějším, co právě běží, a tlačítky Sledovat / Oblíbené / Kanál
- **sledované** kanály přímo z Kick účtu, živé vždy nahoře
- vlastní **oblíbení streameři**, **top čeští streameři**, **živě v češtině a slovenštině** a nejsledovanější streamy na Kicku
- **upozornění**, když některý z oblíbených začne vysílat: jedním stiskem OK se přepnete na jeho stream

**Živý stream a chat**
- overlay chat přes video ve stylu S0undTV, s barevnými nicky
- **sub odznaky** daného kanálu, moderátor, VIP, OG, founder a další
- **animované emotikony** (GIF) přímo v chatu

**Chat, který si nastavíte do detailu** (boční panel, otevře se šipkou dolů)
- styl chatu: Klasický, Bubliny, Stín, Pruhy, Animované
- **průhlednost**, šířka, výška, **pozice**, velikost písma, zpoždění chatu a kvalita videa
- živé statistiky streamu: počet diváků, jak dlouho se vysílá, kategorie, počet sledujících

**Kanály, záznamy a účet**
- detail kanálu s bannerem, ověřením, počtem sledujících, popisem a sociálními sítěmi
- záznamy za posledních 30 dní se **zpětným chatem** synchronizovaným s videem
- přihlášení **QR kódem**: naskenujete ho telefonem a televize je přihlášená, žádné psaní hesla ovladačem
- **watchtime**: sledovanost se počítá stejně jako v oficiální aplikaci

## Ovládání

Celá aplikace je navržená pro **dálkový ovladač**: šipky, OK, Zpět. Dlouhé podržení OK na kartě kanálu otevře rychlou nabídku (sledovat, otevřít kanál, přidat nebo odebrat z oblíbených).

## Technologie

| Vrstva | Použito |
|---|---|
| Platforma | Android TV, Kotlin, celé rozhraní psané v kódu bez Leanback šablon |
| Video | ExoPlayer (HLS) pro živé streamy i záznamy |
| Chat | OkHttp a WebSockety (Pusher) pro živý chat, Glide pro animované GIF emotikony |
| Účet | přihlášení QR kódem (ZXing), sledované kanály a watchtime přes Kick API |

---

*KyckStream TV je osobní, neoficiální projekt a není nijak spojený se společností Kick ani s aplikací S0undTV. Obsah na snímcích patří příslušným streamerům.*
