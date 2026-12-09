---
layout: projekt
projekt: android-tv-launcher
permalink: /projekty/android-tv-launcher/
title: Custom TV Box – vlastní launcher pro Android TV box bez reklam
description: >-
  Vlastní domovská obrazovka pro Xiaomi TV box místo Google TV: hodiny, počasí z domácích meteostanic, oblíbené aplikace,
  nová videa z YouTube kanálů a animovaný spořič se psem a kocourem. Rychlá, bez reklam a doporučení od Googlu.
image: /projekty/android-tv-launcher/og.jpg
kicker: Android TV · launcher
h1: "Custom TV Box: vlastní launcher pro Android TV bez reklam"
lead: >-
  Google TV na Xiaomi boxu bylo pomalé a plné reklam a doporučení, o která jsem nestál. Tak jsem to s Claude Code vzal
  do svých rukou a postavil vlastní domovskou obrazovku: hodiny, počasí z našich meteostanic, oblíbené aplikace,
  nová videa z YouTube a spořič, ve kterém na zahradě dovádí pes a kocour.
stitky: [Bez reklam, Počasí z vlastních stanic, YouTube bez přihlášení, Animovaný spořič, Ovládání ovladačem]
kategorie: UtilitiesApplication
os: Android TV
chces: launcher
klicova_slova: [vlastní launcher Android TV, Android TV launcher bez reklam, Xiaomi TV box launcher, nahradit Google TV, Google TV bez reklam, Android TV spořič obrazovky, Mi Box launcher, WebView launcher]
en: >-
  Custom TV Box is a custom home screen for a Xiaomi Android TV box that replaces the slow, ad-heavy Google TV launcher. It shows
  a large clock with name days and sunrise times, weather from my own two weather stations with alerts, a dock of favourite apps,
  the newest videos from chosen YouTube channels via public RSS, and recently used apps. The screensaver plays animated stories of a dog
  and a cat in our garden, both hand-written chapters and randomly composed new ones. Built with Claude Code as a Java WebView app.
galerie:
  - { src: /projekty/android-tv-launcher/launcher-1-domu.webp, alt: "Domovská obrazovka Custom TV Box: hodiny, svátek, počasí ze dvou meteostanic, upozornění a oblíbené aplikace", titulek: "Domovská obrazovka.", popisek: "Hodiny, svátek, východ a západ slunce, počasí z obou meteostanic s upozorněními a dlaždice oblíbených aplikací." }
  - { src: /projekty/android-tv-launcher/launcher-2-radky.webp, alt: "Řádky s videi a rozkoukanými seriály v launcheru pro Android TV", titulek: "Řádky s obsahem.", popisek: "Nová videa z vybraných YouTube kanálů a naposledy spuštěné aplikace. V náhledu jsou ukázková data, na boxu skutečná videa." }
  - { src: /projekty/android-tv-launcher/launcher-3-nastaveni.webp, alt: "Nastavení launcheru na televizi: motivy podle slunce, dlaždice a animace pozadí", titulek: "Nastavení na televizi.", popisek: "Motivy podle skutečného slunce, polární záře v pozadí, vzhled dlaždic, aplikace a spořič, vše ovladačem." }
  - { src: /projekty/android-tv-launcher/launcher-4-sporic.webp, alt: "Spořič obrazovky na Android TV: animovaný pes a kocour na zahradě, hodiny a počasí", titulek: "Spořič se psem a kocourem.", popisek: "Na zahradě ve Stříbrné Skalici běží příběhy na pokračování. Nahoře hodiny a počasí." }
  - { src: /projekty/android-tv-launcher/launcher-5-snehulak.webp, alt: "Animovaný příběh Sněhulák ve spořiči obrazovky pro Android TV", titulek: "Náhodný příběh.", popisek: "Kromě ručně psaných příběhů skládá aplikace i nové z krátkých scén. Tady staví sněhuláka." }
  - { src: /projekty/android-tv-launcher/launcher-6-pribeh.webp, alt: "Noční scéna spořiče s titulky příběhu, pes a kocour na zahradě", titulek: "Den a noc podle slunce.", popisek: "Obloha se řídí skutečným východem a západem slunce, v noci svítí hvězdy a měsíc." }
---
## Proč vznikl

Xiaomi TV box s Google TV se po každém zapnutí chvíli probouzel a domovská obrazovka byla hlavně reklama: doporučené filmy ze služeb, které nemám, bannery a řádky, které nejdou vypnout. Na televizi přitom pouštíme pořád těch pár stejných aplikací.

Chtěl jsem obrazovku, která naskočí okamžitě, ukáže to, co nás doma zajímá, a nic dalšího. Tak vznikl **Custom TV Box**.

## Co umí

- **Hodiny a den**: velký čas, datum, číslo týdne, kdo má svátek a státní svátky, východ a západ slunce.
- **Počasí z našich meteostanic**: aktuální teplota a stav z obou stanic s grafem a upozorněními, třeba na mráz, déšť u rodičů nebo rychle klesající tlak. Data jdou ze stejných stanic jako [domácí meteostanice](/projekty/meteostanice/).
- **Oblíbené aplikace**: dlaždice pro YouTube (přes SmartTube, bez reklam), Oneplay, Prima+, Streamlet a [Kick přes KyckStream TV](/projekty/kyckstream-tv/). Podržením OK se dají přesunout.
- **Nová videa z YouTube**: řádek s náhledy nejnovějších videí z vybraných kanálů. Čte se z veřejného RSS, takže bez přihlášení a bez doporučovacího algoritmu.
- **Naposledy spuštěné aplikace** a seznam všech aplikací v boxu.
- **Spořič obrazovky** ve dvou variantách: hodiny s počasím, nebo animované příběhy psa a kocoura na naší zahradě. Jedenáct příběhů na pokračování jsme vymysleli sami, další aplikace skládá náhodně z krátkých scén. Mají zvuky i hudbu a v zimě sněží.
- **Motivy podle slunce**: barvy i obloha se mění se skutečným svítáním a soumrakem, v pozadí může běžet polární záře.
- **Nastavení přímo na televizi**, celé ovládané ovladačem.

## Jak to funguje

1. **Domovská obrazovka je webová stránka.** Celé rozhraní je jeden HTML soubor s animacemi v Canvasu. Dá se ladit v prohlížeči na počítači a pak se přibalí do aplikace i s písmy.
2. **Android aplikace v Javě** ho zobrazí ve WebView a přes malý most zpřístupní to, co web sám neumí: seznam a spouštění aplikací, naposledy použité aplikace, stahování RSS z YouTube a nastavení doby spořiče.
3. **Spořič** je samostatná služba Androidu (DreamService), takže se spouští i ve chvíli, kdy box usne nad jinou aplikací.
4. **Úklid boxu**: přes `adb` jsem vypnul Google TV launcher a odebral předinstalované aplikace Apple TV, Amazon a Mi TV. Custom TV Box je nastavený jako výchozí domovská obrazovka. Návrat ke Google TV jsou tři příkazy.

## Technologie

| Vrstva | Použito |
|---|---|
| Aplikace | Android (Java), WebView, DreamService, minSdk 30 |
| Rozhraní | HTML, CSS, JavaScript, Canvas 2D, Web Audio |
| Data | Weather Underground (vlastní stanice), YouTube RSS |
| Box | Xiaomi TV box s Android TV, nastavení přes adb |
