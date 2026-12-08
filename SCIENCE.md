# Scientific methodology / Méthodologie scientifique

The model is a bottom-up work breakdown structure (WBS), not an empirically calibrated market-price predictor. For each package, enter optimistic a, most likely m, pessimistic b person-days, with 0 <= a <= m <= b. The PERT-inspired weighted estimate is (a+4m+b)/6. Sum each scenario across packages. The all-low/all-high scenarios are simultaneous assumptions, not statistical quantiles or confidence bounds. No independence or probability distribution is assumed. The most likely individual estimates summed are not necessarily the most likely total.

Initial cost = (effort × loaded daily rate + hardware + other upfront costs) × (1 + contingency/100). Nominal TCO = initial cost + monthly operations × 12 × years. Monthly operations should include cloud/API, energy, licenses, monitoring, maintenance and support as relevant; do not duplicate initial expenses. Contingency applies only to initial cost and is user-selected, not calibrated risk. Costs exclude VAT, inflation, discounting, residual values, financing and variable demand unless reflected in user inputs. Sensitivity varies one input at a time by +10%. No calendar duration or ROI is inferred from person-days.

Templates (POC, RAG, ML) and €600/day are illustrative Oppdrag assumptions, not market observations or values derived from the publications. COCOMO II is background, not implemented. Governance work package is inspired by NIST, not a compliance assessment. Validate against historical actuals by project class, using holdout MAE, relative error and bias, and publish sample sizes and assumptions. No empirical validation yet.

## References
1. Malcolm et al. (1959), Operations Research, https://doi.org/10.1287/opre.7.5.646 — PERT.
2. Boehm et al. (2000), Software Cost Estimation with COCOMO II, https://boehmcsse.org/tools/cocomo-ii/ — effort drivers (background).
3. Sculley et al. (2015), NeurIPS, https://research.google/pubs/hidden-technical-debt-in-machine-learning-systems/ — ML maintenance.
4. GAO (2020), https://www.gao.gov/products/gao-20-195g — WBS, uncertainty and sensitivity.
5. NASA, https://swehb.nasa.gov/spaces/SWEHBVC/pages/50888874/SWE-015%2B-%2BCost%2BEstimation — software estimation.
6. NIST (2023), https://doi.org/10.6028/NIST.AI.100-1 — governance and risks.
