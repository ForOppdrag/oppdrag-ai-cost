# Oppdrag AI Cost Calculator

<p align="center"><a href="https://foroppdrag.github.io/oppdrag-ai-cost/"><img src="https://raw.githubusercontent.com/ForOppdrag/ForOppdrag/main/assets/cost.svg" width="100%" alt="Oppdrag AI Cost Calculator"></a></p>

<p align="center"><a href="https://foroppdrag.github.io/oppdrag-ai-cost/"><img src="https://img.shields.io/badge/Launch-AI_Cost_Calculator-C16A3E?style=for-the-badge" alt="Launch AI Cost Calculator"></a></p>

<p align="center"><a href="SCIENCE.md">Scientific methodology</a> · <a href="LICENSE">License</a> · <a href="https://github.com/ForOppdrag/oppdrag-ai-cost/actions">CI status</a> · <a href="https://github.com/ForOppdrag">Oppdrag Open Source Lab</a></p>

**Science-informed AI project budgeting and total cost of ownership.**


Free, bilingual, browser-only tool for AI project scoping. Estimate effort by work package using three-point estimates, initial investment, recurring operations, nominal TCO and sensitivity. Export assumptions and results as JSON. No account or API required.

## Quick start

Run `python -m http.server 8000` at the repository root and visit http://localhost:8000. Run `node --test tests/*.mjs` with Node 22. Deploy via GitHub Pages, branch main, / (root).

## Science

See [SCIENCE.md](SCIENCE.md) for formulas, six references and limitations. Default profiles and rate are illustrative, not market benchmarks. Scenario endpoints are not confidence intervals. No empirical calibration or contractual quote.

## Architecture

`src/calculator.mjs`: deterministic engine; `src/ui.mjs`: bilingual UI; `src/style.css`: Oppdrag palette; `tests/`: unit tests. Apache-2.0 for code; no trademark rights granted.

## Français

Calculez les charges par lot, le budget initial et le coût total de possession d'un projet IA. Les paramètres restent dans le navigateur. Les profils POC, RAG et ML sont modifiables. Les montants sont indicatifs, HT et non actualisés.

## About

Built by [Oppdrag.tech](https://oppdrag.tech/) — AI, data and sovereign infrastructure engineering. Contributions and reproducible validation datasets welcome.
