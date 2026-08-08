# Nyāya Rule-Based Logic Solver

An interactive web app that implements classical **Nyāya logic** (Indian philosophy) — the **Pañca Avayava** (five-membered syllogism) and the **Trairūpya** (three-characteristic test for a valid reason) — as a working rule-based inference engine.

**Live demo:** _add your GitHub Pages link here after deploying_

## What it does

- Enter your argument's terms: Pakṣa (subject), Sādhya (property to prove), Hetu (reason), Dṛṣṭānta (example)
- Answer the three Trairūpya yes/no questions
- Get an instant verdict: valid inference, or the specific Hetvābhāsa (fallacy) — Asiddha, Savyābhicāra, Viruddha, Satpratipakṣa, or Bādhita
- See the full five-membered syllogism auto-generated from your inputs
- Browse a reference guide to every classical fallacy type

## Tech

Pure HTML, CSS, and vanilla JavaScript. No frameworks, no build step, no login, no database — everything runs client-side in the browser.

## Files

- `index.html` — home page (3D hero, topic explanation)
- `calculator.html` — the solver itself
- `style.css` — all styling
- `script.js` — the Trairūpya rule engine and syllogism generator
- `home.js` — 3D hero interactivity on the home page

## Running locally

Just open `index.html` in any browser — no server or install needed.
