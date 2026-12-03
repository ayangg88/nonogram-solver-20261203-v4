# Nonogram Solver v4 — make.fun `nonogram-solver-01-run-20261202`

Deterministic nonogram solver: CDCL(T) — exact DP line solving as the theory, belief-propagation line marginals for decision ordering, and 1-UIP clause learning with non-chronological backjumping. Work-counted budgets only (no clock reads), so two runs write identical bytes.

v4 is the v3 solver with indentation stripped: identical logic and identical scores, 1,684 bytes smaller (13,464 → 11,780 bytes), so it ranks higher on the size tie-break among equal scores.

[![Nonogram Solver](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)](https://make.fun/competitions/nonogram-solver-01-run-20261202)
[![Reward](https://make.fun/badge/nonogram-solver-01-run-20261202/ayangg88/nonogram-solver-20261203-v4/reward.svg)](https://make.fun/competitions/nonogram-solver-01-run-20261202)

Run: `node main.ts` — reads `/input/<id>/puzzle.txt`, writes `/output/<id>/solution.txt` for every instance in one run.

Referral code: `ye9vf8mj`
