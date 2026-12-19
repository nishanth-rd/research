# Tech & AI Research Hub

A permanent, topic-based Markdown knowledge library browsed directly via GitHub code navigation, focused on high-signal summaries, 5-year macro trends, and concise single-column tile cards—without exhausting year-wise paper dumps.

**Start Reading:** [src/01_index.md](src/01_index.md)

## Structure

- `src/01_index.md` — Main Table of Contents linking to every topic and sub-topic.
- `src/topics/<NN>_<topic>/01_index.md` — Broad topic summary, macro trends from the last 5 years, and one general summary.
- `src/topics/<NN>_<topic>/<NN>_<subtopic>.md` — Dynamic sub-topic pages organized into concise topic entries (keyword pills, 2–5 sentence summary, and one HTTPS link at the end).
- `AGENTS.md` — Portable instructions and rules for any AI assistant working in this repository.
- `workflows/` — Step-by-step runbooks for updates, audits, and adding/merging dynamic topics and sub-topics.

## Validation

No build step or external dependencies required (Node.js built-ins only):

```bash
# Validate layout, tile format, timestamps, URLs, and Table of Contents coverage
node scripts/validate.js

# Optional live link & DOI verification
node scripts/validate.js --check-links
```

## Agent-Friendly Maintenance

Start by reading [AGENTS.md](AGENTS.md) and the matching runbook under `workflows/`:

- [workflows/update-research.md](workflows/update-research.md)
- [workflows/audit-links-freshness.md](workflows/audit-links-freshness.md)
- [workflows/add-new-topic.md](workflows/add-new-topic.md)

## License

Software code is licensed under the **MIT License**; research notes and syntheses are licensed under **Creative Commons Attribution 4.0 International (CC-BY-4.0)**. See [LICENSE](LICENSE) for details.
