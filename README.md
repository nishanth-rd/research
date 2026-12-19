# Tech & AI Research Hub

A permanent, topic-based mdBook knowledge library focused on high-signal summaries, 5-year macro trends, and concise tile-based cards—without exhausting year-wise paper dumps.

**Live Portal:** [https://nishanth-rd.github.io/research/](https://nishanth-rd.github.io/research/)

## Structure

- `src/01_index.md` — Main Table of Contents linking to every topic and sub-topic.
- `src/topics/<NN>_<topic>/01_index.md` — Broad topic summary, macro trends from the last 5 years, and one general summary.
- `src/topics/<NN>_<topic>/<NN>_<subtopic>.md` — Dynamic sub-topic pages built with responsive tile cards (keyword pills, 2–5 sentence summary, and one HTTPS link at the end).
- `theme/tiles.css` — Minimal CSS grid and pill styling compatible with mdBook's Ayu theme (no JavaScript required).
- `AGENTS.md` — Portable instructions and rules for any AI assistant working in this repository.
- `workflows/` — Step-by-step runbooks for updates, audits, and adding/merging dynamic topics and sub-topics.

## Local Preview & Validation

```bash
# Validate layout, tile format, timestamps, URLs, and SUMMARY.md coverage
node validate.js

# Optional live link & DOI verification
node validate.js --check-links

# Build or serve locally
mdbook build --dest-dir /tmp/research
mdbook serve --dest-dir /tmp/research
```

Or use the included Docker preview helper:

```bash
./run.sh        # Start preview at http://localhost:8082/research/
./run.sh stop   # Stop preview container
```

## Automation

- `.github/workflows/deploy.yml` — Runs `node validate.js`, builds mdBook, and deploys to GitHub Pages on push to `main`.
- `.github/workflows/weekly-audit.yml` — Runs weekly link checks and freshness audits.

## Agent-Friendly Maintenance

Start by reading [AGENTS.md](AGENTS.md) and the matching runbook under `workflows/`:

- [workflows/update-research.md](workflows/update-research.md)
- [workflows/audit-links-freshness.md](workflows/audit-links-freshness.md)
- [workflows/add-new-topic.md](workflows/add-new-topic.md)

## License

Software code is licensed under the **MIT License**; research notes and syntheses are licensed under **Creative Commons Attribution 4.0 International (CC-BY-4.0)**. See [LICENSE](LICENSE) for details.
