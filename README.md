# DataOut

Learn SQL, Python, Git, Statistics, Exploratory Data Analysis, Predictive Modeling and how to work with LLMs by
doing, on real data. DataOut is a browser-based learning site: short lessons, code and query editors that run
entirely in your browser, tier exams, guided and unguided capstone projects, a daily exercise and notebook-style
playgrounds.

There is no query server. SQL runs in the browser with [sql.js](https://github.com/sql-js/sql.js) (SQLite compiled
to WebAssembly) inside a Web Worker, so a runaway query can be stopped (or times out after 15 seconds) without
freezing the page, and the datasets are static files served with the app. The only backend is
[Supabase](https://supabase.com), used for sign-in, saving lesson progress, and handling premium subscriptions
through Razorpay.

## What is in it

| Area | What it does |
| ---- | ------------ |
| **Learn SQL** (`/learn/sql`) | 41 lessons in four tiers: Beginner (10), Intermediate (12), Advanced (10) and Expert (9). Each lesson has a written **Learn** tab, a **Practice** test on small made-up tables with hidden cases, and three **On real data** challenges. Lessons unlock one after another. |
| **Learn Python** (`/learn/python`) | 269 live lessons across five live tiers: Foundations (50 lessons) and Core Python (58 lessons, including a 17-lesson regular expressions course) are open from the start; Object-Oriented Python (41 lessons), Python for Data (78 lessons: NumPy, pandas, visualisation, statistics, machine learning and data sources) and Professional Python (42 lessons: testing, typing, internals, performance, concurrency, packaging and building applications) unlock progressively, one tier's exam at a time. Python runs in your browser with Pyodide, including NumPy, pandas, matplotlib, SciPy, statsmodels, scikit-learn, SymPy, DuckDB, Polars, BeautifulSoup, SQLAlchemy, NetworkX, pytest and pydantic. Each lesson has a written **Learn** tab with runnable examples, a **Practice** test with hidden cases, and three **On real data** challenges on the NYC Flights 2013, Palmer Penguins, Spotify 2024 and Chinook datasets. Every tier ends with an exam of 10 questions. Algorithms and Problem Solving is a sixth tier still being built, shown as coming soon. |
| **Learn Git** (`/learn/git`) | 56 lessons across four tiers, all live: Git Foundations (14, open from the start: the core loop, status and diff, staging, .gitignore, and undoing mistakes), Branching & Merging (14), Remotes & Collaboration (14) and Advanced Git & Real Workflows (14, stash, rewriting history safely, bisecting bugs, and recovery). Git runs in your browser with [isomorphic-git](https://isomorphic-git.org) against a real, seeded repository per lesson, a terminal for typing real git commands, and a small file editor for the handful of lessons that need it. Each hands-on lesson has a written **Learn** tab and a **Practice** exercise graded on the resulting repository state (commit history, file contents, branch, tags), not on the literal commands typed. Every tier ends with a 10-question exam. |
| **Learn Statistics** (`/learn/stats`) | 48 lessons across four tiers: Descriptive Statistics, Probability & Distributions, Inferential Statistics and Relationships & Real-World Analysis (12 lessons each). Each lesson has a written **Learn** tab and a **Practice** test grading real Python code with hidden cases. Every tier ends with a 12-question exam. |
| **Learn Exploratory Data Analysis** (`/learn/eda`) | 5 lessons with no tiers, on the habits real analysis starts with: profiling a new dataset, finding and understanding missingness, finding duplicates and inconsistent categories, spotting outliers and type problems, and visualizing distributions and relationships to ask better questions. Each has a **Practice** test grading real Python code. Once every lesson is done, 8 guided and unguided capstone projects open, across 8 real datasets (Titanic, Online Retail, Adult Census Income, Airbnb listings, Open Food Facts, World Development Indicators, Student Performance and NOAA Storm Events), assembled in a notebook. |
| **Learn Predictive Modeling** (`/learn/ml`) | 5 lessons with no tiers, on model-fitting fundamentals: train/test splitting, fitting a first model, evaluating honestly, overfitting and data leakage, and encoding categorical features and handling missing predictors. Each has a **Practice** test grading real Python code with scikit-learn. Once every lesson is done, 8 guided and unguided capstone projects open, on the same 8 real datasets as the EDA path, this time building and evaluating a model instead of just exploring the data. |
| **Working with LLMs** (`/learn/llm`) | 19 lessons across four tiers: How LLMs Actually Work (6, with an interactive widget for tokenization, embeddings and sampling), Prompting (4), Building with LLM APIs (5) and Retrieval and Agents (4). No practice tab: every lesson is **Learn**-only, often with a hands-on widget and a short concept check, and no API key is ever required. How LLMs Actually Work has no exam and unlocks the next tier once every lesson in it is done; the other three tiers each end with a 10-question exam. |
| **Tier exams** (for example `/learn/sql/exam/:tier`) | A separate page per tier with no hints, graded on code, multiple choice, or both depending on the path. Pass to unlock the next tier. |
| **Capstone projects** (for example `/learn/eda/project/:projectId`) | SQL (4, after the Expert tier), Exploratory Data Analysis (8) and Predictive Modeling (8) each end with guided and unguided projects on real datasets, worked through in a notebook instead of a single answer box. |
| **Daily exercise** (`/exercise/sql`) | One real-world question a day on real data, picked from the date (UTC), with a walkthrough that unlocks after solving or after three attempts. |
| **Playground** (`/playground/sql`) | A notebook for SQL: SQL and Markdown cells sharing one in-memory database, built-in datasets, CSV upload, and export/import of notebooks. |
| **Python playground** (`/playground/python`) | A notebook for Python: Python and Markdown cells sharing one session, the built-in datasets as `rows('palmer-penguins')`, pandas and numpy loaded on first import, a Stop button, and export/import of notebooks. |
| **Profile** (`/profile`) | Your name, overall progress and badges for finished tiers, passed exams and milestones, across every path. |
| **Subscription** (`/subscribe`) | A premium tier (monthly, 6-monthly or yearly, through Razorpay) unlocks every premium lesson, tier and capstone project across every path, and lets you jump straight to any lesson or tier without finishing earlier ones first. Most lessons stay free; subscription state and checkout are handled by Supabase Edge Functions. |
| **Accounts** | Email/password, Google and GitHub sign-in through Supabase. The lesson, exercise and playground pages, the profile and the subscription page need a login; the overview pages and Settings are public. |
| **Themes** | Nine themes in Settings, including three special editions (Endgame, Iron Man and Captain America). The choice is saved per browser. |

## Tech stack

- [React 19](https://react.dev), [React Router 7](https://reactrouter.com) and [Vite 8](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) (tokens defined in `src/index.css`)
- [sql.js](https://github.com/sql-js/sql.js) for SQLite in the browser, run in a Web Worker (`src/workers/sqlWorker.js`, client in `src/lib/sqlWorkerClient.js`)
- [Pyodide](https://pyodide.org) (Python compiled to WebAssembly) in a Web Worker for the Python playground and for every path's graded Python practice (`src/workers/pythonWorker.js`), loaded from a CDN on first use
- [isomorphic-git](https://isomorphic-git.org) and [LightningFS](https://github.com/isomorphic-git/lightning-fs) in a Web Worker for the Git path (`src/workers/gitWorker.js`), a real git implementation against a real, in-browser virtual filesystem
- [CodeMirror 6](https://codemirror.net) for the SQL editor (syntax highlighting and table/column autocomplete), loaded on demand
- [Supabase](https://supabase.com) (`@supabase/supabase-js`) for auth, progress and the Edge Functions behind the subscription system
- [Razorpay](https://razorpay.com) checkout, loaded from their CDN, for the premium subscription
- [Phosphor Icons](https://phosphoricons.com) (`@phosphor-icons/react`) for icons across the app
- [anime.js](https://animejs.com) for the scroll-reveal animations on the landing pages
- [react-markdown](https://github.com/remarkjs/react-markdown) with `remark-gfm` for lesson documents
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Data and credits

Every dataset lives in `public/datasets/` and is described, with its author, source, licence and the changes made to it, in `public/datasets/manifest.json`. The same details are shown next to the data in the playground. If you reuse a dataset, keep its attribution and licence.

| Dataset | Author | Source | Licence | Changes |
| ------- | ------ | ------ | ------- | ------- |
| Most Streamed Spotify Songs 2024 | Nidula Elgiriyewithana | [Kaggle](https://www.kaggle.com/datasets/nelgiriyewithana/most-streamed-spotify-songs-2024) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Modified: converted to SQLite, text decoding fixed, numbers and dates cleaned, one empty column and 2 duplicate rows removed. |
| Palmer Penguins | Dr. Kristen Gorman and the Palmer Station LTER; packaged by Allison Horst, Alison Hill and Kristen Gorman | [palmerpenguins](https://allisonhorst.github.io/palmerpenguins/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Converted to SQLite, an `id` column added, missing values stored as NULL. |
| Chinook music store | Luis Rocha | [chinook-database](https://github.com/lerocha/chinook-database) | [MIT](https://opensource.org/license/mit) | Used unchanged (release v1.4.5). |
| NYC flights 2013 | Hadley Wickham; original data from the US Bureau of Transportation Statistics and other US government sources | [nycflights13](https://github.com/tidyverse/nycflights13) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Converted to SQLite, some columns dropped and two date columns added, every 10th flight kept. |
| Titanic passenger manifest | Kaggle ("Titanic: Machine Learning from Disaster" competition) | [mirrored on GitHub](https://github.com/datasciencedojo/datasets/blob/master/titanic.csv) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Converted to SQLite, unchanged otherwise. |
| Online Retail (UK, Dec 2010 to Feb 2011) | Dr. Daqing Chen | [UCI Machine Learning Repository](https://archive.ics.uci.edu/dataset/352/online+retail) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Converted to SQLite, subset to a 2-month window to keep the download small. |
| Adult Census Income | Ronny Kohavi and Barry Becker | [UCI Machine Learning Repository](https://archive.ics.uci.edu/dataset/2/adult) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Converted to SQLite with an added header row; missing values kept as the original literal "?" rather than NULL, on purpose. |
| Student Performance (Math & Portuguese) | Paulo Cortez | [UCI Machine Learning Repository](https://archive.ics.uci.edu/dataset/320/student+performance) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Converted to two SQLite tables, one per subject, unchanged otherwise. |
| World Development Indicators (5 series, 2003 to 2023) | The World Bank | [World Bank Open Data](https://data.worldbank.org/indicator/NY.GDP.PCAP.CD) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 5 indicators merged into one SQLite table, reshaped to one row per country and year, trimmed to 2003 to 2023. |
| NOAA Storm Events, 2023 (6 states) | NOAA National Centers for Environmental Information | [NOAA NCEI Storm Events Database](https://www.ncei.noaa.gov/pub/data/swdi/stormevents/csvfiles/) | Public domain (US government work) | Subset to 6 states and 19 of the original 51 columns. |
| Airbnb listings, Asheville NC | Inside Airbnb | [Inside Airbnb](http://insideairbnb.com/get-the-data/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Converted to SQLite, trimmed from 90 original columns to 22. |
| Open Food Facts (US products) | Open Food Facts contributors | [Open Food Facts](https://world.openfoodfacts.org/data) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) | Filtered to US products, nutrients flattened to 5 named fields per 100g, sampled to 5,445 rows. |

The Spotify data is licensed under CC BY-SA 4.0 and the Open Food Facts data under ODbL 1.0, both share-alike licences, so the modified databases built from them in this repository are shared under those same licences. The Chinook customers, employees and sales are made up; only the music catalogue comes from real libraries.

Third-party software keeps its own licences, including [sql.js](https://github.com/sql-js/sql.js) (MIT), [CodeMirror](https://codemirror.net) (MIT), [React](https://react.dev) (MIT) and the other packages listed in `package.json`.

## Licence

The code and lesson text in this repository are released under the [MIT License](LICENSE). The MIT licence covers the code and lessons only. The datasets are covered by the licences in the table above, not by the MIT licence.
