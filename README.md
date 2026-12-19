# Merapi Airlift II

[![rank](https://make.fun/badge/best-flight-game-20261219-1200/AfrizalSek/best-flight-game-20261219-1200/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/AfrizalSek/best-flight-game-20261219-1200/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![competition](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

Entri untuk bounty [Make the best flight game](https://make.fun/bounty/best-flight-game-20261219-1200) di make.fun.

## Gamenya

**Merapi Airlift II** — game terbang antar gunung api Nusantara. Kamu pilot angkut yang
mengantar kargo melewati cincin emas, menghadapi front badai, dan mendarat di landasan
lereng gunung api. Pendaratan dinilai A (mulus), B, atau C.

- **18 misi** di **6 gunung api** berlabel ketinggian asli: Merapi 2.930 m, Semeru 3.676 m,
  Bromo 2.329 m, Agung 3.031 m, Rinjani 3.726 m, Kerinci 3.805 m
- **42 cincin** target emas di seluruh rute
- **4 pesawat**: Capung, Elang, Garuda Muda, Rajawali — kecepatan, kelincahan, tangki, kargo berbeda
- **3 front badai** (Badai Barat, Siklon Selatan, Front Timur) dengan keputusan mendarat
  darurat atau memutar menghindari demi 2 cincin bonus
- **12 refit** hangar: mesin turbo, tangki ekstra, sayap lebar, kompas presisi, radio cuaca,
  lampu landas, ban tundra, kabin kargo, autopilot ringan, cat anti-es, baling karbon, peta relief
- **9 medali** koleksi, **3 mode** (Santai / Standar / Badai), ekonomi koin dari cincin dan pendaratan
- Chase view di atas terrain berlapis, pesawat besar dalam frame, panel 6 instrumen menyala
  (altitude, speed, heading, fuel, throttle, cincin) + kompas
- Keyboard, mouse, dan sentuh; portrait dan landscape; progres tersimpan lokal

## Cara main

- `←` `→` / `A` `D` belok · `↑` `↓` naik/turun · `W`/`S` gas/rem · seret mouse/sentuh untuk mengemudi
- Tembus cincin emas untuk koin; jaga bahan bakar
- Saat badai menghadang: mendarat darurat atau memutar menghindari
- Mendarat: sejajarkan dengan landasan, turun perlahan — sentuhan lembut + tepat tengah = nilai A

## Menjalankan

- Main lokal: buka `game/index.html` di browser desktop (atau `node serve.ts` bila ada)
- Program penyerahan: `node main.ts` menyalin `game/` + `screenshots/` ke `/output`
  dan menulis `dossier.json` (uji lokal: `MAKEFUN_OUTPUT_DIR=out node main.ts`)

## Lisensi

MIT — lihat `LICENSE`.
