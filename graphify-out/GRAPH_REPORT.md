# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 5 files · ~10,068 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .csv 6, (none) 1)

## Summary
- 299 nodes · 748 edges · 17 communities (13 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4094821f`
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
- layoutView
- pmDens
- pmMini
- fiLegend
- regLegend

## God Nodes (most connected - your core abstractions)
1. `draw()` - 48 edges
2. `showResult()` - 15 edges
3. `setMap()` - 15 edges
4. `cantName()` - 14 edges
5. `modTap()` - 14 edges
6. `applyH()` - 13 edges
7. `polyPath()` - 12 edges
8. `visible()` - 12 edges
9. `showQ()` - 12 edges
10. `compLaunch()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `fiOpts()` --indirect_call--> `damAct()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 4_
- `showInfo()` --calls--> `toLV95()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 8 → community 1_
- `consistent()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 7_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 8_
- `satRender()` --calls--> `setH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 8_

## Import Cycles
- None detected.

## Communities (17 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.08
Nodes (44): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), damAct(), damArt(), damInfo() (+36 more)

### Community 2 - "draw"
Cohesion: 0.14
Nodes (32): applyH(), bboxOf(), clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes() (+24 more)

### Community 3 - "lsGet"
Cohesion: 0.25
Nodes (9): camRot(), capture(), defCfg(), initialMapId(), loadCfg(), lsGet(), mapOK(), mapUI() (+1 more)

### Community 4 - "showQ"
Cohesion: 0.14
Nodes (25): aliasesOf(), answerUI(), capOf(), checkText(), core(), fiLakesCH(), fiOpts(), fiQuestions() (+17 more)

### Community 5 - "compLaunch"
Cohesion: 0.11
Nodes (32): applyLayers(), askLen(), baseLbl(), chipCounts(), chipHTML(), compInfo(), compLaunch(), compLegend() (+24 more)

### Community 6 - "applyCfg"
Cohesion: 0.15
Nodes (17): applyCfg(), compAllowed(), compHome(), compRender(), enabledMods(), endSketch(), mapAllows(), openTeacher() (+9 more)

### Community 7 - "liveTick"
Cohesion: 0.09
Nodes (31): analyze(), applyRec(), bootCv(), buildLSH(), consistent(), easeH(), enterLocked(), enterSat() (+23 more)

### Community 8 - "satRender"
Cohesion: 0.17
Nodes (16): dataToTile(), gsCoord(), gsGo(), lv95ToWgs(), satBox(), satClamp(), satFit(), satFrame() (+8 more)

### Community 9 - "lsSet"
Cohesion: 0.29
Nodes (7): lsSet(), pinHash(), pmReadTeacher(), saveCfg(), setBar(), setStyle(), tryPin()

### Community 10 - "tileToData"
Cohesion: 0.67
Nodes (3): lv95ToData(), tileToData(), wgsToLv95()

### Community 12 - "layoutView"
Cohesion: 0.40
Nodes (5): applyDev(), detectDev(), layoutView(), zoomAt(), zoomCenter()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `showQ`, `compLaunch`, `applyCfg`, `liveTick`, `satRender`, `layoutView`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `liveTick` to `app.js`, `draw`, `lsGet`, `compLaunch`, `applyCfg`, `lsSet`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.080338266384778 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `showQ`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.1431451612903226 - nodes in this community are weakly interconnected._
- **Should `showQ` be split into smaller, more focused modules?**
  _Cohesion score 0.14 - nodes in this community are weakly interconnected._