# Merapi Airlift II

[![rank](https://make.fun/badge/best-flight-game-20261219-1200/AfrizalSek/best-flight-game-20261219-1200/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/AfrizalSek/best-flight-game-20261219-1200/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![competition](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

Entri untuk bounty [Make the best flight game](https://make.fun/bounty/best-flight-game-20261219-1200) di make.fun.

## Gamenya

**Merapi Airlift II** — game terbang antar gunung api Nusantara. Kamu pilot angkut yang
mengantar kargo melewati cincin emas, menghadapi front badai, dan mendarat di landasan
lereng gunung api. Pendaratan dinilai A (mulus), B, atau C.

**18 misi × 3 mode × 4 pesawat × 3 cuaca = 648 penerbangan.**

- **18 misi** di **6 gunung api** berlabel ketinggian asli: Merapi 2.930 m, Semeru 3.676 m,
  Bromo 2.329 m, Agung 3.031 m, Rinjani 3.726 m, Kerinci 3.805 m — semua terbuka dari peta rute
- **42 cincin** target emas di seluruh rute, dengan progres kampanye CINCIN x/42 di HUD
- **4 pesawat**: Capung, Elang, Garuda Muda, Rajawali — kecepatan, kelincahan, tangki, kargo berbeda
- **3 cuaca / front badai** (Badai Barat, Siklon Selatan, Front Timur) dengan momen keputusan
  terkuantifikasi di tengah misi: mendarat darurat (kargo utuh 100%, tanpa bonus, nilai C) atau
  terobos badai (+2 cincin bonus, hull −12%, turbulensi mengikis rangka dan kargo)
- **Skor × multiplier**: tiap cincin 250 skor × multiplier beruntun (×1,0–×4,0, reset bila terlewat),
  checklist misi 5 butir, panel kondisi hull/engine/fuel/kargo, indikator angin (kt),
  dan minimap rute 6 gunung api
- **12 refit** hangar: mesin turbo, tangki ekstra, sayap lebar, kompas presisi, radio cuaca,
  lampu landas, ban tundra, kabin kargo, autopilot ringan, cat anti-es, baling karbon, peta relief
- **9 medali** koleksi, **3 mode** (Santai / Standar / Badai), ekonomi koin dari cincin dan pendaratan
- Chase view 3/4 di atas terrain berlapis fajar: sawah terasering, sungai, jalan, kluster desa,
  landasan, gunung api besar berplume asap, pesawat miring (bank) dengan bayangan di tanah,
  panel 6 instrumen menyala (altitude, speed, heading, fuel, throttle, cincin)
- Keyboard, mouse, dan sentuh; portrait dan landscape; progres tersimpan lokal

## Cara main

- `←` `→` / `A` `D` belok · `↑` `↓` naik/turun · `W`/`S` gas/rem · seret mouse/sentuh untuk mengemudi
- Tembus cincin emas untuk skor × multiplier dan koin; jaga bahan bakar dan hull
- Saat badai menghadang: mendarat darurat (kargo utuh, nilai C) atau terobos (+2 cincin, hull −12%)
- Mendarat: sejajarkan dengan landasan, turun perlahan — sentuhan lembut + tepat tengah = nilai A

## Menjalankan

- Main lokal: buka `game/index.html` di browser desktop (atau `node serve.ts` bila ada)
- Program penyerahan: `node main.ts` menyalin `game/` + `screenshots/` ke `/output`
  dan menulis `dossier.json` (uji lokal: `MAKEFUN_OUTPUT_DIR=out node main.ts`)

## Lisensi

MIT — lihat `LICENSE`.
