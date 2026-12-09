# KyckStream TV

**Kick klient pro Android TV, inspirovaný aplikací S0undTV.**

![KyckStream TV](images/cover.png)

KyckStream TV je neoficiální aplikace pro sledování streamů z platformy [Kick](https://kick.com) na Android TV boxu. Vznikla
proto, aby se Kick dal pohodlně sledovat na velké televizi s ovladačem v ruce. Vzorem byla aplikace S0undTV, oblíbený
klient Twitche pro televize: chat přes video, který si nastavíte přesně podle sebe.

## Co umí

**Domovská obrazovka**
- velký panel s tím nejzajímavějším, co právě běží, a tlačítky Sledovat / Oblíbené / Kanál
- **Sledované** kanály přímo z vašeho Kick účtu, živé vždy nahoře
- vlastní **Oblíbené**, **Top čeští streameři**, **Živě v češtině a slovenštině** a nejsledovanější streamy na Kicku
- upozornění, když některý z oblíbených začne vysílat: jedním stiskem OK se přepnete na jeho stream

**Živý stream a chat**
- overlay chat přes video ve stylu S0undTV, s barevnými nicky
- **sub odznaky** daného kanálu (podle počtu měsíců), moderátor, VIP, OG, founder a další
- **animované emotikony** (GIF) přímo v chatu
- zpráva se zalamuje pod nick, takže využívá celou šířku okna

**Plně konfigurovatelný chat** (boční panel, otevře se šipkou dolů)
- styl chatu: Klasický, Bubliny, Stín, Pruhy, Animované (bubliny jemně najedou a po chvíli vyblednou)
- průhlednost, šířka, výška, pozice, velikost písma, zpoždění chatu, kvalita videa
- živé statistiky streamu: počet diváků, jak dlouho se vysílá, kategorie, počet sledujících

**Kanály a záznamy**
- detail kanálu s bannerem, ověřením, počtem sledujících, popisem a sociálními sítěmi
- záznamy za posledních 30 dní se **zpětným chatem** synchronizovaným s videem
- vlastní „offline“ obrázky streamerů, když zrovna nevysílají

**Kick účet**
- přihlášení **QR kódem**: naskenujete ho telefonem, potvrdíte a televize je přihlášená, žádné psaní hesla ovladačem
- se sledovanými kanály a počítáním sledovanosti (watchtime) jako v oficiální aplikaci

## Ovládání
Celá aplikace je navržená pro **dálkový ovladač**: šipky, OK, Zpět. Dlouhé podržení OK na kartě kanálu otevře
rychlou nabídku (sledovat, otevřít kanál, přidat/odebrat z oblíbených).

## Technologie
Android TV · Kotlin · ExoPlayer (HLS) · OkHttp a WebSockety (Pusher) pro živý chat · Glide (včetně animovaných GIF) ·
ZXing (QR kód) · celé rozhraní je psané v kódu, bez Leanback šablon

## Galerie
| | |
|---|---|
| ![Domovská obrazovka](images/01-home.png) | ![Živý stream](images/02-live-stream.png) |
| ![Nastavení chatu](images/03-chat-settings.png) | ![Detail kanálu](images/04-channel.png) |
| ![Záznamy](images/05-vods.png) | |

---
*KyckStream TV je osobní, neoficiální projekt a není nijak spojený se společností Kick. Obsah na snímcích patří
příslušným streamerům.*

## Obsah složky
- `images/`: prezentační obrázky (televize na pozadí, nadpis, popisek); `cover.png` je úvodní obrázek
- `screenshots/`: čisté snímky obrazovky 1920×1080 bez rámečku
- `showcase.json`: název, popis, štítky a seznam obrázků pro automatické převzetí do jiného repozitáře
- `tools/`: skript, který obrázky vygeneruje znovu (`python3 tools/vytvor_mockupy.py`, potřebuje Pillow)
