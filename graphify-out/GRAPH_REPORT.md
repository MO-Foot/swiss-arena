# Graph Report - swiss-arena  (2026-12-05)

## Corpus Check
- 6 files · ~10,714 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .csv 6, (none) 1, .geojson 1)

## Summary
- 314 nodes · 787 edges · 17 communities (13 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9db62952`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- lsGet
- showQ
- compLaunch
- applyCfg
- liveTick
- satRender
- lsSet
- tileToData
- costruisci_dighe.py
- fiLegend
- pmDens
- pmMini
- lkInit
- regLegend

## God Nodes (most connected - your core abstractions)
1. `draw()` - 53 edges
2. `showResult()` - 15 edges
3. `setMap()` - 15 edges
4. `applyH()` - 14 edges
5. `cantName()` - 14 edges
6. `modTap()` - 14 edges
7. `polyPath()` - 13 edges
8. `visible()` - 13 edges
9. `proj()` - 12 edges
10. `showQ()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 2_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 8_
- `bootCv()` --calls--> `loadMap()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 3 → community 7_
- `applyCfg()` --calls--> `draw()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 6_
- `askLen()` --calls--> `draw()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 5_

## Import Cycles
- None detected.

## Communities (17 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.08
Nodes (51): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), damAct(), damArt(), damInfo() (+43 more)

### Community 2 - "draw"
Cohesion: 0.12
Nodes (36): clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes(), drawMeas(), drawModule() (+28 more)

### Community 3 - "lsGet"
Cohesion: 0.20
Nodes (10): bootCv(), camRot(), capture(), defCfg(), initialMapId(), loadCfg(), loadScript(), lsGet() (+2 more)

### Community 4 - "showQ"
Cohesion: 0.22
Nodes (13): aliasesOf(), answerUI(), capOf(), checkText(), core(), gResume(), gsIndex(), lakeLabelPos() (+5 more)

### Community 5 - "compLaunch"
Cohesion: 0.11
Nodes (34): applyLayers(), askLen(), baseLbl(), baseThumbs(), chipCounts(), chipHTML(), compInfo(), compLaunch() (+26 more)

### Community 6 - "applyCfg"
Cohesion: 0.15
Nodes (17): applyCfg(), compAllowed(), compHome(), compRender(), enabledMods(), endSketch(), mapAllows(), openTeacher() (+9 more)

### Community 7 - "liveTick"
Cohesion: 0.10
Nodes (32): analyze(), applyH(), applyRec(), buildLSH(), consistent(), easeH(), enterLocked(), enterSat() (+24 more)

### Community 8 - "satRender"
Cohesion: 0.10
Nodes (25): applyDev(), dataToTile(), detectDev(), fmtK(), fmtN(), gsCoord(), gsGo(), layoutView() (+17 more)

### Community 9 - "lsSet"
Cohesion: 0.29
Nodes (7): lsSet(), pinHash(), pmReadTeacher(), saveCfg(), setBar(), setStyle(), tryPin()

### Community 10 - "tileToData"
Cohesion: 0.67
Nodes (3): lv95ToData(), tileToData(), wgsToLv95()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "lkInit"
Cohesion: 0.60
Nodes (5): bboxOf(), lkInit(), parsePath(), railInit(), roadInit()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `showQ`, `compLaunch`, `applyCfg`, `liveTick`, `satRender`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `liveTick` to `app.js`, `draw`, `compLaunch`, `applyCfg`, `lsSet`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.07607843137254902 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `showQ`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.12380952380952381 - nodes in this community are weakly interconnected._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.1051693404634581 - nodes in this community are weakly interconnected._