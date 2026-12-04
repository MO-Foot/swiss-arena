# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 4 files · ~9,530 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 285 nodes · 704 edges · 18 communities (14 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `19b4b6ec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- lsGet
- cantName
- compLaunch
- lkInit
- pmOpen
- satSchedule
- showInfo
- applyCfg
- layoutView
- pmDens
- pmMini
- tileToData
- fiLegend
- regLegend

## God Nodes (most connected - your core abstractions)
1. `draw()` - 46 edges
2. `showResult()` - 15 edges
3. `setMap()` - 15 edges
4. `modTap()` - 14 edges
5. `applyH()` - 13 edges
6. `polyPath()` - 12 edges
7. `visible()` - 12 edges
8. `cantName()` - 12 edges
9. `showQ()` - 12 edges
10. `compLaunch()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `fiOpts()` --indirect_call--> `fiAct()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 4_
- `ringKm2()` --calls--> `fmtN()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 9 → community 1_
- `consistent()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 3_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 8_
- `satRender()` --calls--> `setH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 3 → community 8_

## Import Cycles
- None detected.

## Communities (18 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.11
Nodes (34): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), fiAct(), fiDist(), findCant() (+26 more)

### Community 2 - "draw"
Cohesion: 0.17
Nodes (28): applyH(), clipSeg(), compact(), compFill(), draw(), drawLakes(), drawModule(), drawPois() (+20 more)

### Community 3 - "lsGet"
Cohesion: 0.06
Nodes (46): analyze(), applyRec(), bootCv(), buildLSH(), camRot(), capture(), consistent(), defCfg() (+38 more)

### Community 4 - "cantName"
Cohesion: 0.15
Nodes (24): aliasesOf(), answerUI(), capOf(), checkText(), core(), fiEx(), fiLakesCH(), fiOpts() (+16 more)

### Community 5 - "compLaunch"
Cohesion: 0.12
Nodes (31): applyLayers(), askLen(), baseLbl(), chipCounts(), compInfo(), compLaunch(), compLegend(), compTabTo() (+23 more)

### Community 6 - "lkInit"
Cohesion: 0.67
Nodes (4): bboxOf(), lkInit(), parsePath(), roadInit()

### Community 7 - "pmOpen"
Cohesion: 0.31
Nodes (9): compAllowed(), compHome(), compRender(), endSketch(), pmFilter(), pmHome(), pmNext(), pmOpen() (+1 more)

### Community 8 - "satSchedule"
Cohesion: 0.22
Nodes (11): satBox(), satClamp(), satFit(), satFrame(), satNote(), satPan(), satPatch(), satRender() (+3 more)

### Community 9 - "showInfo"
Cohesion: 0.33
Nodes (6): dataToTile(), fmtK(), lv95ToWgs(), ringKm2(), showInfo(), toLV95()

### Community 10 - "applyCfg"
Cohesion: 0.20
Nodes (11): applyCfg(), chipHTML(), enabledMods(), mapAllows(), openTeacher(), pmClose(), pmSetVis(), pmSyncTeacher() (+3 more)

### Community 12 - "layoutView"
Cohesion: 0.40
Nodes (5): applyDev(), detectDev(), layoutView(), zoomAt(), zoomCenter()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "tileToData"
Cohesion: 0.67
Nodes (3): lv95ToData(), tileToData(), wgsToLv95()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `lsGet`, `cantName`, `compLaunch`, `pmOpen`, `satSchedule`, `applyCfg`, `layoutView`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `lsGet` to `app.js`, `applyCfg`, `draw`, `compLaunch`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.10695187165775401 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `cantName`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `lsGet` be split into smaller, more focused modules?**
  _Cohesion score 0.06376811594202898 - nodes in this community are weakly interconnected._
- **Should `cantName` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._