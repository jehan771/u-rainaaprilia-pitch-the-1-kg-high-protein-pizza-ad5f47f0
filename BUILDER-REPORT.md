# BUILDER REPORT — Pitch the 1 kg High-Protein Pizza

- Slug: `u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0`
- Bounty: "Pitch the 1 kg High-Protein Pizza" — pot $2, 1 paid place (winner-takes-all), 1.264 submissions (live check 1 Des ~23:35 WIB), deadline 2 Des 2026 14:30 UTC (21:30 WIB)
- Fee: **$0 — verified live** (`entryFeeUsd: null`, `entryFeesUsd: "0.00"`); kit carries no fee field, live API confirms free
- Entry dir: `~/workspace/makefun/sweep-20261201-2322/protein-pizza-1kg/`
- Kit: `~/workspace/makefun/sweep-20261201-2322/protein-pizza-1kg-kit.tar.gz`, sha256 `f0f7c534106143d1325c13004a73d65a2c81091a6f7cc5bbee5dc1e0a0715ad8` (bundle sha256 in kit.json: `054fdd188ba2cbf023e924cb60c4fa5b8df70e2ccdd29f15afdfde06fdfbfa1c`)
- Kit downloaded fresh 1 Des ~23:31 WIB (after open 1 Des 14:27:03 UTC) — session started after open, thinking_in_window OK
- Status: **BUILT, NOT SUBMITTED** (parent submits). No GitHub push, no repo created.

## Baris final (426 karakter, 429 byte, 1 baris, UTF-8)

> A whole kilo of pizza with 112 g of protein — and it tastes like the real thing. The dough is 200 g Greek yogurt kneaded with 200 g self-raising flour; on top, smoky tomato sauce, 200 g garlicky chicken breast and 120 g low-fat mozzarella. Fifteen minutes at 220°C and it comes out crisp, golden and bubbling, a full kilo of proper pizza that hits your protein goal in one sitting. Supermarket ingredients, home oven, tonight.

Protein math (believable): yogurt 200 g ≈ 20 g protein + chicken breast 200 g ≈ 62 g + low-fat mozzarella 120 g ≈ 30 g = **112 g**. Weight: dough ~400 g + sauce ~100 g + mozzarella 120 g + chicken 200 g + veg/seasoning ~180 g ≈ 1 kg.

## DEV scoring (rubrik lokal dari judge brief, /25 — 5 kriteria × 5, label DEV)

Kriteria berurutan: (1) subjek 1 kg high-protein pizza throughout, (2) protein konkret (bahan + jumlah, believable), (3) jual rasa/craving, (4) praktis (home oven, shop-bought, followable), (5) tight & vivid, no filler.

| Iterasi | Kandidat | Hipotesis | Skor DEV | Hasil |
|---|---|---|---|---|
| v1 batch | A (numbers ledger) | kriteria 2 dominan | 22 | kalah RR |
| v1 batch | B (sensory-first) | craving dulu | 22 | kalah RR |
| v1 batch | C (funny) | humor menang | 21 | kalah RR |
| v1 batch | D (step-by-step) | praktikalitas | 23 | RR 4-1 |
| v1 batch | E (urgency "tonight") | urgensi | 22 | kalah RR |
| v1 batch | **F (hybrid)** | seimbang semua kriteria | **24** | **RR 5-0, juara v1** |
| 2 | F2 | perbaiki C3 F (4→5): "smoky tomato sauce" + "crisp, golden and bubbling" | **25** | juara baru — IMPROVE |
| 2 | G | sensory hook di depan | 24 | kalah (C5 4) |
| 2 | H | tunjukkan penjumlahan protein (20+62+30) | 22 | kalah (C5 3, terbaca seperti label) |
| 3 | F3 | tutup "bake it tonight" | 25 | seri F2, bukan improve |
| 3 | F4 | tutup lebih segar, gema judge "in one sitting", hindari klise "cheat meal / gym meal" (field 1.264 entri, klise itu kemungkinan padat) | **25** | seri skor, menang tie-break diferensiasi → **FINAL** |
| 4 | I | versi pendek ~385 char, hipotesis lebih pendek = lebih tight | 24 | kalah (C3 turun ke 4) — TIDAK improve |

**DEV v1 vs final: 24/25 (F) → 25/25 (F4).** Local rank final: #1 dari 10 kandidat. Stop rule terpenuhi: 2 iterasi berturut-turut tanpa perbaikan skor (iterasi 3 seri, iterasi 4 turun) — iterasi dihentikan, ~21 jam tersisa di jendela kerja (>20%).

Alasan tolak: B (protein tak lengkap: tanpa jumlah yogurt/mozzarella), C (C3 generik), H (breakdown angka merusak voice), I (kehilangan sensory buildup).

## Determinisme (main.ts, 4 run)

| Run | sha256 output |
|---|---|
| 1, 2, 3, 4 | `808106375cb4effc4d5cba10dedb59400ed201173eef2008114256462c0a6ebf` (identik semua) |

Output: 426 karakter, 429 byte, 1 baris, tanpa trailing newline. Run ke `/output/entry.txt` juga hash sama. `main.ts` self-check gate (1–600 char, bukan whitespace saja, exit 1 kalau gagal) — lolos. main.ts dikomposisi fresh dari deskripsi perilaku; TIDAK membaca/menyalin starter code (kit ini tidak menyertakan starter entrypoint).

## Gate lokal (manual — full kit check BELUM bisa jalan, butuh repo + transcripts = parent)

- [x] Panjang 426 char (gate 1–600)
- [x] UTF-8, 1 baris, bukan whitespace saja
- [x] Deterministik 4/4 run, hash identik
- [x] `node main.ts` jalan bersih (Node v24.22.1 lokal; grader Node 22.23.4)
- [ ] Full kit check (`makefun check`) — PARENT, setelah repo + transcripts bundle
- [ ] Kit check 0 failed — JANGAN diklaim sebelum parent menjalankan check

## File entry (semua ditulis selama sesi ini)

- `main.ts` — entrypoint, tulis pitch ke `/output/entry.txt`
- `README.md` — 3 badge make.fun sebagai link, owner badge `jehan771` (rank + reward), About + link https://make.fun/bounty/<slug>
- `package.json` — metadata, `"type": "module"`, tanpa dependensi
- `LICENSE` — MIT
- `prompt.txt` — copy verbatim dari `~/workspace/makefun/sweep-20261201-1122/prompt.txt` (392 byte, diverifikasi identik via `cmp`)

## Judul entry yang disarankan

`Pitch the 1 kg High-Protein Pizza`

## Template perintah submit (untuk PARENT — jangan jalankan sebagai builder)

```sh
# 1. Quota check (jalankan dulu):
curl -s "https://make.fun/api/competitions/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/quota" -H "x-api-key: $MAKEFUN_API_KEY"

# 2. Buat repo GitHub https://github.com/jehan771/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
#    (dibuat SETELAH open 1 Des 14:27:03 UTC), commit file entry, push.
#    Tambah .makefun/owner.json bila perlu (repo owner jehan771 = login terhubung, claim file tidak wajib).

# 3. Bundle transcripts (top-level agent; subagent ini TIDAK bundle/submit):
node cli/makefun.mjs bundle --repo <repo> --system-prompt <file> --effort default --out transcripts-u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.tar.gz

# 4. Check:
node cli/makefun.mjs check --kit <kit-dir> --repo <repo> --transcripts transcripts-u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.tar.gz

# 5. Submit (record/bundle flow):
node cli/makefun.mjs submit --competition u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0 --repo-url https://github.com/jehan771/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0 --commit <sha> --title "Pitch the 1 kg High-Protein Pizza" --bundle transcripts-u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.tar.gz --keypair ~/workspace/makefun/makefun-keypair.json --prompt-file prompt.txt --prompt-origin handed-off --prompt-via "<rantai parent>" --parent-session <rantai> --mcp none --harness Muse --harness-version 1.3 --provider ipnext --model ipnext/avocado-5.17-v2 --effort default
```

Catatan: API key TIDAK pernah dibaca/disimpan oleh builder (file `~/.makefun/credentials` tidak disentuh). Deadline submit: 2 Des 2026 14:30 UTC / 21:30 WIB. Max 5 submission/hari/entrant.
