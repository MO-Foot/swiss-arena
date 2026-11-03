## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Swiss Arena: come aggiornare il grafo
- Il file `app.html` è l'app compilata (codice + dati incorporati, 9 MB). Il grafo si costruisce dal codice in `sorgenti/` (app.js, app.css, markup.html), che deriva da `app.html`.
- Dopo ogni modifica a `app.html` esegui `python3 aggiorna_grafo.py` (rigenera `sorgenti/` e aggiorna `graphify-out/`), poi fai il commit anche di `sorgenti/` e `graphify-out/`.
- Prima di rispondere su struttura, livelli o moduli dell'app, interroga il grafo (`graphify query`, `explain`, `path`) invece di rileggere `app.html`.
- I template originali, gli script dei dati (fiumi, laghi, strade) e i dati GeoJSON non sono nel repository: sono andati persi nell'azzeramento dell'ambiente del 3.11.2026.
