# Rozpočet

**Rodinný rozpočet a sdílené akce v jedné aplikaci.** Inspirováno Settle Up a Spendee · by **Adam Chuchel**

![Přehled rozpočtu na desktopu a iPhonu](rozpocet-1-prehled.png)

Rozpočet vznikl jako náhrada za Settle Up, kde jsme si pro každý měsíc zakládali novou skupinu, jen abychom viděli, kolik jsme utratili. Teď výdaje a příjmy zapisujeme průběžně do jedné aplikace a přehledy se počítají samy.

## Co umí

- **Přehled domácnosti:** výdaje a příjmy po měsících i letech, rozpad podle kategorií, měsíční plán s upozorněním na přečerpání a srovnání s minulým měsícem.
- **Kdo co platil a kdo komu dluží:** každý výdaj jde rozdělit rovným dílem, procenty nebo pevnými částkami. Aplikace hlídá vyrovnání a dluh jde zapsat jedním klepnutím.
- **Akce s hosty:** dovolená nebo víkend jako samostatná akce, do které jde pozvat i lidi mimo domácnost. Host vidí jen svoje akce a zapisuje do nich svoje platby, vyrovnání se počítá zvlášť. V přehledu domácnosti se celá akce započte jako jeden balík do zvoleného měsíce.
- **Cizí měny:** všechny měny ISO 4217, kurz se k datu platby dotáhne z ČNB.
- **Plánované platby:** hypotéka, energie a předplatné s připomínkou splatnosti.
- **Automatické kategorie:** mapa obchodníků (Albert → Potraviny, IKEA → Dům…), která se učí z historie.

![Akce s hosty a vyrovnání](rozpocet-2-akce.png)

## Automatizace a notifikace

- **Apple Pay → Zkratky → API:** po zaplacení kartou v iPhonu pošle automatizace ve Zkratkách platbu do Rozpočtu. Platba se zapíše sama, dostane kategorii a čeká na rychlou kontrolu. Přístup je přes token, který umí jen zapisovat a nic nepřečte.
- **Push notifikace:** nový výdaj partnera, výdaj v akci, přečerpaný plán kategorie, blížící se plánovaná platba, večerní souhrn a čas na vyrovnání. Každý si je nastaví sám, včetně vlastních textů. Web Push je napsaný bez knihovny (šifrování RFC 8291 a VAPID přes WebCrypto).

**Teď ladíme:** automatizace a API pro Zkratky z iPhonu a notifikace.

![Automatické zapisování plateb a notifikace](rozpocet-3-automatizace.png)

## Jak to funguje

- **PWA:** na iPhonu stačí v Safari „Přidat na plochu“, bez App Store. Na desktopu má aplikace rozložení se sidebarem a klávesové zkratky (`N` nový záznam, `/` hledání).
- **Běží na Cloudflare Workers** (free tier) s databází **Cloudflare D1** (SQLite). Kvůli limitům free plánu čtou přehledy předpočítané měsíční souhrny místo celé historie.
- **Bezpečnost:** vlastní přihlášení (PBKDF2-SHA256), session v HttpOnly cookie, ochrana proti CSRF, zámek účtu po neúspěšných pokusech. Částky se ukládají v haléřích, nikdy jako float.
- **Nasazení:** GitHub Actions po pushi do `main` (lint, build, `wrangler deploy`).

## Technologie

| Vrstva | Použito |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui |
| UI doplňky | vaul (iOS sheety), motion (animace), lucide-react (ikony), sonner (toasty), Recharts (grafy), cmdk |
| Data a routing | TanStack Query, React Router 7 |
| Backend | Cloudflare Workers + Hono, Cloudflare D1, cron pro notifikace |
| Integrace | denní kurzy ČNB, Web Push (VAPID), iOS Zkratky přes REST API |

---

*Snímky jsou z ukázkové instance s vymyšlenými daty (domácnost Adam a Petra, hosté Tomáš a Klára). Jednotlivé obrazovky z desktopu a iPhonu, ve světlém i tmavém režimu, jsou ve složce [`obrazovky/`](obrazovky/).*
