<div align="center">

<a href="https://fairvalue.mohak.codes"><img src="docs/assets/readme/banner.svg" alt="FairValue: football market values, measured and audited. Price the player. Audit the price." width="100%"></a>

**A model that values footballers without ever being told their nationality,<br>and an audit of who it still gets wrong.**

**[Open FairValue →](https://fairvalue.mohak.codes)**

</div>

---

## You first

Three players. No names. What would the market pay? Decide, then open the card.

**A.** Right winger, 18, La Liga. 100 matches, 42 goals, 43 assists.

<details>
<summary>&nbsp;Turn the card over</summary>

> **Lamine Yamal.** The market says **€200M**. The model said €129.9M.<br>
> It saw the goals. It has no input called *once in a generation*.

</details>

**B.** Defensive midfielder, 29, Premier League. 40 matches, 2 goals, 1 assist.

<details>
<summary>&nbsp;Turn the card over</summary>

> **Rodri.** The market says **€50M**. The model said €8.4M.<br>
> On these numbers alone you might have said the same. The model is only as good as what it can see.

</details>

**C.** Right winger, 24, Premier League. 82 matches, 23 goals, 22 assists.

<details>
<summary>&nbsp;Turn the card over</summary>

> **Bukayo Saka.** The market says **€110M**. The model said €111.4M.<br>
> Sometimes it just knows.

</details>

Over 5,820 players the model explains **89% of the variation** in (log) market value for players it was not trained on. So it's good, and like you it makes mistakes.

**This project is about the mistakes.** When a model misses, does it miss everyone the same way?

---

## The gap runs the other way

<p align="center">
  <img src="docs/assets/readme/fairness-gap.svg" alt="Dot-and-whisker chart in log units. The signed residual gap, non-UEFA minus UEFA, is +0.093 for Model A within leagues (95% CI +0.063 to +0.124) and +0.164 for Model B (+0.121 to +0.207). The accuracy gap in mean absolute error is +0.011 and −0.009, both intervals including zero." width="100%">
</p>

The starting guess was that players from outside UEFA would be valued *lower* than comparable UEFA players. The data said no.

- **Equally accurate for both groups.** The difference in typical error is indistinguishable from zero.
- **Wrong in opposite directions.** It guesses too low for non-UEFA players and slightly too high for UEFA players. Within the same league the gap is **+0.093** in log value (95% interval 0.063 to 0.124), about 10%.
- **It doesn't go away.** It is there in all ten value bands, for every algorithm tried, for clubs the model has never seen, and with a stricter minutes rule.
- **It isn't everywhere.** It is largest in Russia (+0.264) and Türkiye (+0.257). In England, Italy, France, Portugal and Germany it is close to zero.

An accuracy score would have shown none of this. That is the point: *equally accurate* and *equally fair* are different claims.

> [!IMPORTANT]
> This is an association in a selected population: clubs in 14 European first divisions, players with 450 minutes or more. It is not evidence of discrimination and not a causal effect of nationality. The filter also drops 79% of non-UEFA players against 47% of UEFA players, and the target, Transfermarkt's community value, may carry bias of its own.

The whole argument, with every table: **[the fairness audit](docs/reports/FAIRNESS_AUDIT.md)**.

---

## How do you audit something for what it can't see?

Nationality, citizenship, birthplace and national-team data **never enter the model**. They sit in a separate table that is joined only after the predictions are made. A guard refuses to train any model that sees such a column, and the API rejects a request that sends one.

That makes the model nationality-*blind*, not nationality-*free*. A league can stand in for a passport. So the audit measures what comes out, instead of trusting what went in.

And because an audit is only worth something if it can't be steered:

1. **Decided first.** The population, questions, models and metrics were [fixed in writing](docs/RESEARCH_DESIGN.md) before training. Later changes are dated.
2. **Judged on strangers.** Every reported number comes from predictions on players the model did not train on.
3. **No peeking.** Features use only matches played before each player's own valuation date.
4. **Attacked from five sides.** Other algorithms, other thresholds, unseen clubs, clustered intervals, value bands. All of them are reported.

---

## Walk around

<p align="center">
  <img src="docs/assets/readme/hero-overview.png" alt="The FairValue Overview page: the Valuation Theatre, a perspective football pitch where each of the seven most valuable players is a lane running from the model's held-out estimate to the observed Transfermarkt value." width="100%">
</p>

**The Theatre.** Every player is a lane. The solid dot is the market; the outline is the model. The space between them is the story.

| | |
|---|---|
| <img src="docs/assets/readme/valuation-journey.png" alt="A SHAP waterfall that starts at €2.2M and moves input by input, ending at the served Model A estimate of €197M against an observed €200M."><br>**The journey.** What pushed this price up, and what pulled it down, exactly. | <img src="docs/assets/readme/fairness-audit.png" alt="The interactive Fairness Audit, with the headline within-league signed gap of +0.093."><br>**The audit.** Every result above, to take apart yourself. |
| <img src="docs/assets/readme/terminal-explorer.png" alt="The Terminal's Player Explorer: a filterable, sortable table of players."><br>**The terminal.** All 5,820 players. Filter, sort, compare four at a time. | <img src="docs/assets/readme/stories.png" alt="The Stories cover with the lead story: The gap runs the other way."><br>**The stories.** The long reads, built from the same numbers. |

The site computes no research figure of its own; each one is read from a generated output or the live API. It sleeps when nobody is there, so the first page can take a few seconds.

<sub>Screenshots are from a production build with the full 5,820-player export, which is dataset content and isn't committed. A fresh clone shows an eight-player showcase. Portraits were switched off for the capture.</sub>

---

## For people who check

<details>
<summary><b>Results at a glance</b></summary>

<br>

<p align="center">
  <img src="docs/assets/readme/model-comparison.svg" alt="Grouped bars of held-out log R² for Ridge, Random Forest, default HGB and tuned HGB. Model A scores 0.856, 0.836, 0.885 and 0.891. Model B scores 0.585, 0.617, 0.665 and 0.669." width="100%">
</p>

| Held-out, HGB (Optuna) | Model A | Model B |
|---|---|---|
| Log R² | **0.891** | 0.669 |
| Log MAE | 0.406 | 0.725 |
| Median absolute error (EUR) | €0.62M | €1.06M |
| Tier classifier accuracy | 0.793 | 0.665 |
| Signed gap, non-UEFA − UEFA, **league-stratified** (log) | **+0.093** (0.063 to 0.124) | +0.164 (0.121 to 0.207) |
| Signed gap, non-UEFA − UEFA, **raw** (log) | +0.097 (0.067 to 0.126) | +0.213 (0.170 to 0.257) |
| Accuracy gap (MAE), league-stratified | +0.011 (−0.008 to 0.031) | −0.009 (−0.039 to 0.022) |

Sources: [model evaluation](docs/reports/MODEL_EVALUATION.md) and the
[fairness audit](docs/reports/FAIRNESS_AUDIT.md), generated into `reports/models/` and
`reports/fairness/`. The log scale is primary because EUR averages are dominated by the most
expensive players.

**Model A and Model B**

| | Model A | Model B |
|---|---|---|
| Inputs | Performance, profile **and** league and club context | Performance and profile only |
| Purpose | The primary model: best available prediction | A comparison: how much of the value, and of the gap, depends on where a player plays |
| Held-out log R² (HGB, Optuna) | **0.891** | 0.669 |

Removing league identity and club strength drops R² from 0.891 to 0.669: where a player plays explains
much of what they are worth, beyond how they play. The comparison is descriptive, not a causal
decomposition.

</details>

<details>
<summary><b>How it works, stage by stage</b></summary>

<br>

<p align="center">
  <img src="docs/assets/readme/architecture.svg" alt="Architecture. Research: Transfermarkt tables, point-in-time dataset, feature matrix without demographics, nested cross-validation, held-out predictions, fairness audit. An audit-only lookup holding nationality is joined only at audit time. Product: a final refit on all players feeds FastAPI, which feeds the Next.js product, which also reads a research export generated from the reports." width="100%">
</p>

| Stage | What it does |
|---|---|
| **Data** | Builds a point-in-time dataset from the Transfermarkt tables. Features use only matches before each player's own valuation date, so nothing leaks from the future. Quality checks and a coverage audit show who survives each filter. |
| **Locked design** | Population, research questions, models and metrics were fixed in [RESEARCH_DESIGN](docs/RESEARCH_DESIGN.md) before training ([D-011](docs/DECISIONS.md)). Later changes are recorded as dated decisions. |
| **Models** | Ridge, Random Forest and HistGradientBoosting regressors plus a four-tier classifier, under 5-fold CV stratified on tier, with Optuna tuning nested inside the outer folds. Tracked in MLflow. The primary model was chosen by a rule stated in advance. |
| **Fairness audit** | Signed and absolute error gaps, raw and league-stratified, with 2,000-replicate stratified bootstrap intervals; tier error rates; a Fairlearn cross-check; calibration within predicted-value deciles; club-grouped CV and club-clustered bootstrap. |
| **Explainability** | SHAP (TreeExplainer), globally and per group; DiCE counterfactuals on the tier classifier, which change match statistics only and are compared across groups. |
| **Monitoring** | Simulated drift against the previous season (PSI and an Evidently report) and a written retraining policy. |
| **Service** | FastAPI: `POST /predict`, `POST /explain`, `GET /metadata`, `GET /health`. The web app reports the model as online only when the served model versions and dataset fingerprint match the research registry. |

The served models are refits on all 5,820 players, so a live estimate differs from the held-out one used in the research. The product labels which is which.

<p align="center">
  <img src="docs/assets/readme/population-funnel.svg" alt="Horizontal bars of players surviving each filter. Of players with a current valuation, 10,395 UEFA and 8,969 non-UEFA; in a covered league 5,536 and 1,842; eligible with at least 450 minutes, 4,324 and 1,496." width="100%">
</p>

</details>

<details>
<summary><b>Reproduce the research</b></summary>

<br>

**Prerequisites.** Python 3.12 (CI version; `pyproject.toml` allows 3.11+), and for the product Node 20.9+ (CI uses 22). A clean
clone contains **code, documentation and committed report outputs only**. Raw data, processed
datasets, trained `models/*.joblib`, the full player export and MLflow runs are git-ignored and are
regenerated by the steps below.

```bash
git clone https://github.com/17mohak/fairvalue.git && cd fairvalue
python -m venv .venv
```

Commands below use the Windows interpreter path; on macOS or Linux use `./.venv/bin/python`.

```bash
./.venv/Scripts/python -m pip install -r requirements.txt
./.venv/Scripts/python -m src.data.acquire          # raw tables (~113 MB), checksums verified
./.venv/Scripts/python -m src.data.build_dataset    # processed dataset
./.venv/Scripts/python -m src.models.train          # nested CV, ~20 min, held-out predictions + MLflow
./.venv/Scripts/python -m src.models.final          # refit served models on all players
./.venv/Scripts/python -m src.fairness.audit        # fairness audit on held-out predictions
./.venv/Scripts/python -m pytest -q                 # 138 tests; data tests skip without the dataset
```

`bash scripts/run_pipeline.sh` runs the whole sequence in order (about 1.5 hours, including nested
Optuna and DiCE). The data is acquired from a public upstream; its licensing is discussed
[below](#data-licensing-and-limits). Browse experiments with
`python -m mlflow ui --backend-store-uri mlruns`.

**Run the API and the web app.** The API needs the trained models, so run the pipeline (at least
through `src.models.final`) first.

```bash
./.venv/Scripts/python -m uvicorn src.api.app:app --port 8000   # API; docs at /docs
cd web && npm ci && npm run dev                                 # http://localhost:3000
```

Copy `web/.env.example` to `web/.env.local` if the API is not on `127.0.0.1:8000`. Without the
full export the web app shows an eight-player showcase.
`python -m src.product.players` writes the full 5,820-player export (git-ignored: it is dataset
content). To run both services together: `docker compose up --build`. See
[DEPLOYMENT](docs/DEPLOYMENT.md) and [PRODUCT](docs/PRODUCT.md).

**Tests.** 138 Python tests (unit tests on synthetic data, plus data and leakage tests on the real
build) and 181 web tests (`cd web && npm test`). GitHub Actions runs both suites, builds the web
app, and retrains on a reproducible 20% subset as a regression gate.

</details>

<details>
<summary><b>Every document</b></summary>

<br>

| | |
|---|---|
| [Research design](docs/RESEARCH_DESIGN.md) | Population, questions, models and metrics (locked) |
| [Fairness audit](docs/reports/FAIRNESS_AUDIT.md) | Primary results, robustness and per-league detail |
| [Model evaluation](docs/reports/MODEL_EVALUATION.md) | Accuracy by algorithm, position, tier, minutes and league |
| [Supplementary checks](docs/reports/SUPPLEMENTARY_CHECKS.md) | Unseen clubs and within-club dependence |
| [Explainability](docs/reports/EXPLAINABILITY.md) | SHAP and DiCE |
| [Coverage audit](docs/reports/COVERAGE_AUDIT.md) · [Scope assessment](docs/reports/RESEARCH_SCOPE_ASSESSMENT.md) | Who the data covers, and who it loses |
| [Model card](docs/MODEL_CARD.md) · [Data card](docs/DATA_CARD.md) | Intended use, limits, provenance |
| [Known limitations](docs/KNOWN_LIMITATIONS.md) | Biases and caveats |
| [EU AI Act assessment](docs/EU_AI_ACT_ASSESSMENT.md) | Risk classification (not legal advice) |
| [Product](docs/PRODUCT.md) · [Deployment](docs/DEPLOYMENT.md) · [Monitoring](docs/MONITORING.md) | The web app, hosting and drift policy |
| [Decisions](docs/DECISIONS.md) · [Changelog](docs/CHANGELOG.md) · [Project state](docs/PROJECT_STATE.md) | Why things are the way they are |

Layout: `src/` research and API code · `web/` Next.js product · `reports/` generated outputs ·
`docs/` documentation · `models/` registry (binaries ignored) · `tests/` · `scripts/` · `deploy/`.

</details>

---

## Data, licensing and limits

- **Data.** Match and valuation data come from
  [dcaribou/transfermarkt-datasets](https://github.com/dcaribou/transfermarkt-datasets) (a CC0
  repository of data scraped from Transfermarkt; upstream updates are paused, valuations run to 12 June
  2026). Raw data is not redistributed here. **Transfermarkt's own terms have not been reviewed**, so
  the licensing of the underlying content is uncertain. See the [data card](docs/DATA_CARD.md) and
  [provenance](docs/DATA_PROVENANCE.md).
- **Images.** Player portraits and their terms are listed on the product's credits page. Public
  availability of an image does not establish a licence to reuse it; unlicensed images are not committed
  to this repository, and none appear in this README.
- **Code licence.** [MIT](LICENSE), for the source code and documentation written for FairValue. It
  does not cover the data (Transfermarkt-derived, licensing uncertain), the Berlin / WikiPortraits
  portraits (CC BY-SA 4.0, credited per image), the flag icons (their own MIT licence) or third-party
  fonts and packages.
- **Scope.** Findings describe players at clubs in 14 European first divisions, valued June 2025 to June
  2026, and are not the global market. Asian and North American players are barely represented in the
  non-UEFA group (mostly African and South American players in Europe).
- **Use.** FairValue is research software. Its estimates reproduce a community valuation for a
  selected population and are not financial, scouting or transfer advice.

## Credits

- Data: [dcaribou/transfermarkt-datasets](https://github.com/dcaribou/transfermarkt-datasets) and
  Transfermarkt.
- Flags: [flag-icons](https://github.com/lipis/flag-icons) (MIT).
- Libraries: scikit-learn, MLflow, Optuna, Fairlearn, SHAP, DiCE, Evidently, FastAPI, Pydantic, Next.js.
- Typefaces: Big Shoulders Display, Archivo and Source Serif 4.
- Portrait attributions are on the product's `/credits` page.

---

<div align="center">

Built by **[Mohak Mandwani](https://mohak.codes)**. Questions, corrections and takedown requests: [open an issue](https://github.com/17mohak/fairvalue/issues).

</div>
