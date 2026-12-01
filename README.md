# Pitch the 1 kg High-Protein Pizza

[![Competition](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![Rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/jehan771/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![Reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/jehan771/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

## About

Entry for the make.fun bounty [Pitch the 1 kg High-Protein Pizza](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0) — a one-line pitch for a 1 kg high-protein pizza recipe (112 g of protein), written by `main.ts` to `/output/entry.txt`.

The pitch: a dough of 200 g Greek yogurt + 200 g self-raising flour, topped with smoky tomato sauce, 200 g garlicky chicken breast and 120 g low-fat mozzarella, baked 15 minutes at 220°C — a full kilo of proper pizza that hits your protein goal in one sitting, from supermarket ingredients and a home oven.

## How it works

`main.ts` (Node ≥ 22.18, no dependencies, no network) writes the pitch as a fixed
constant to `/output/entry.txt` and self-checks the gate before writing: UTF-8 text,
1–600 characters, not only white space — it exits 1 if the gate fails. The output is
fully deterministic: every run produces byte-identical output.

```sh
node main.ts
```

## Files

- `main.ts` — entrypoint: writes the pitch to `/output/entry.txt`
- `prompt.txt` — the opening prompt for this build, verbatim
- `README.md` — this file
- `package.json` — package metadata (no dependencies)
- `LICENSE` — MIT
