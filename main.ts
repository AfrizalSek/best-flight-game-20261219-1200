// Merapi Airlift II — program penyerahan entri (Node 22, pustaka standar saja).
//
// Menyalin game/ dan screenshots/ dari folder program ini ke direktori keluaran
// (/output di grader; MAKEFUN_OUTPUT_DIR untuk uji lokal), lalu menulis
// dossier.json dengan pustaka vendor make.fun. Dossier adalah ringkasan yang
// dibaca juri: outline source game + screenshot.
//
// Jalankan lokal:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Batas scorer: 4 screenshot maks 256 KiB, game maks 993 berkas / 48 MiB,
// jalur maks 1000 byte, teks outline maks 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("dossier.json tertulis; entri siap.");
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier berhenti pada penolakan pertama; laporkan semua pelanggaran
  // batas yang bisa ditemukan lokal supaya satu run cukup untuk memperbaikinya.
  console.error("dossier ditolak: " + err.message);
  for (const line of listCapProblems(out)) console.error("  " + line);
  process.exitCode = 1;
}

function listCapProblems(dir: string): string[] {
  const problems: string[] = [];
  const shotsDir = join(dir, "screenshots");
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((n) => !n.startsWith(".")).sort()
    : [];
  if (shots.length === 0) problems.push("screenshots/ kosong");
  if (shots.length > 4) problems.push(`screenshots/ berisi ${shots.length} berkas (maks 4)`);
  for (const name of shots) {
    const size = statSync(join(shotsDir, name)).size;
    if (size > 262144) problems.push(`screenshots/${name} ${size} byte (maks 262144)`);
  }
  let files = 0;
  let bytes = 0;
  const walk = (d: string, rel: string) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = rel ? rel + "/" + e.name : e.name;
      if (Buffer.byteLength(p) > 1000) problems.push(`game/${p} jalur terlalu panjang`);
      if (e.isDirectory()) walk(join(d, e.name), p);
      else if (e.isFile()) { files++; bytes += statSync(join(d, e.name)).size; }
      else problems.push(`game/${p} bukan berkas biasa`);
    }
  };
  const gameDir = join(dir, "game");
  if (!existsSync(join(gameDir, "index.html"))) problems.push("game/index.html hilang");
  else walk(gameDir, "");
  if (files > 993) problems.push(`game/ berisi ${files} berkas (maks 993)`);
  if (bytes > 50331648) problems.push(`game/ total ${bytes} byte (maks 50331648)`);
  return problems;
}
