# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 4 files · ~9,334 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 281 nodes · 690 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `28bfaad8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- lsGet
- showQ
- compLaunch
- applyH
- pmOpen
- satSchedule
- satRender
- layoutView
- showInfo
- pmDens
- pmMini
- compRender

## God Nodes (most connected - your core abstractions)
1. `draw()` - 45 edges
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
- `satSchedule()` --indirect_call--> `satRender()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 8 → community 9_
- `ringKm2()` --calls--> `fmtN()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 12 → community 1_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 2_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 9_
- `bootCv()` --calls--> `loadMap()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 3 → community 6_

## Import Cycles
- None detected.

## Communities (16 total, 2 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.08
Nodes (42): bandLabel(), cantKm2(), cantName(), cityList(), compInfo(), compLegend(), compTap(), fiDist() (+34 more)

### Community 2 - "draw"
Cohesion: 0.16
Nodes (29): bboxOf(), clipSeg(), compact(), compFill(), draw(), drawLakes(), drawModule(), drawPois() (+21 more)

### Community 3 - "lsGet"
Cohesion: 0.09
Nodes (25): applyCfg(), bootCv(), camRot(), capture(), chipHTML(), defCfg(), enabledMods(), initialMapId() (+17 more)

### Community 4 - "showQ"
Cohesion: 0.14
Nodes (24): aliasesOf(), answerUI(), capOf(), checkText(), core(), fiAct(), fiEx(), fiLakesCH() (+16 more)

### Community 5 - "compLaunch"
Cohesion: 0.14
Nodes (27): applyLayers(), baseLbl(), chipCounts(), compLaunch(), compTabTo(), endSketch(), esc(), fmtT() (+19 more)

### Community 6 - "applyH"
Cohesion: 0.11
Nodes (30): analyze(), applyH(), applyRec(), buildLSH(), consistent(), easeH(), enterLocked(), enterSat() (+22 more)

### Community 7 - "pmOpen"
Cohesion: 0.43
Nodes (7): pmClose(), pmFilter(), pmHome(), pmNext(), pmOpen(), pmSetVis(), pmShow()

### Community 8 - "satSchedule"
Cohesion: 0.33
Nodes (7): satBox(), satClamp(), satFit(), satPan(), satSchedule(), satZoomAbs(), zoomCenter()

### Community 9 - "satRender"
Cohesion: 0.25
Nodes (8): lv95ToData(), satFrame(), satNote(), satPatch(), satRender(), satTile(), tileToData(), wgsToLv95()

### Community 10 - "layoutView"
Cohesion: 0.50
Nodes (4): applyDev(), detectDev(), layoutView(), zoomAt()

### Community 12 - "showInfo"
Cohesion: 0.33
Nodes (6): dataToTile(), fmtK(), lv95ToWgs(), ringKm2(), showInfo(), toLV95()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "compRender"
Cohesion: 0.67
Nodes (3): compAllowed(), compHome(), compRender()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `lsGet`, `showQ`, `compLaunch`, `applyH`, `satRender`, `layoutView`, `compRender`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `applyH` to `app.js`, `draw`, `lsGet`, `compLaunch`, `pmOpen`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.08013937282229965 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `showQ`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `lsGet` be split into smaller, more focused modules?**
  _Cohesion score 0.09 - nodes in this community are weakly interconnected._
- **Should `showQ` be split into smaller, more focused modules?**
  _Cohesion score 0.14130434782608695 - nodes in this community are weakly interconnected._