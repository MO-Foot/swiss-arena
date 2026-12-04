# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 4 files · ~9,492 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 284 nodes · 702 edges · 15 communities (13 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c54fd0c8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- lsGet
- cantName
- compLaunch
- applyH
- renderSetup
- satSchedule
- satRender
- fmtN
- layoutView
- pmDens
- pmMini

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
- `satSchedule()` --indirect_call--> `satRender()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 8 → community 9_
- `startLive()` --indirect_call--> `liveTick()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 3_
- `fiOpts()` --indirect_call--> `fiAct()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 4_
- `showInfo()` --calls--> `toLV95()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 9 → community 10_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 2_

## Import Cycles
- None detected.

## Communities (15 total, 2 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.09
Nodes (32): cantKm2(), cityList(), compInfo(), compLegend(), compTap(), fiAct(), fiDist(), fiIntro() (+24 more)

### Community 2 - "draw"
Cohesion: 0.15
Nodes (30): bboxOf(), clipSeg(), compact(), compFill(), draw(), drawLakes(), drawModule(), drawPois() (+22 more)

### Community 3 - "lsGet"
Cohesion: 0.09
Nodes (31): analyze(), bootCv(), camRot(), capture(), defCfg(), enterLocked(), enterSat(), exitSat() (+23 more)

### Community 4 - "cantName"
Cohesion: 0.13
Nodes (28): aliasesOf(), answerUI(), cantName(), capOf(), checkText(), core(), fiEx(), fiLakesCH() (+20 more)

### Community 5 - "compLaunch"
Cohesion: 0.14
Nodes (27): applyLayers(), askLen(), baseLbl(), chipCounts(), compLaunch(), compTabTo(), esc(), fmtT() (+19 more)

### Community 6 - "applyH"
Cohesion: 0.16
Nodes (19): applyH(), applyRec(), buildLSH(), consistent(), easeH(), evMap(), grayOf(), inBox() (+11 more)

### Community 7 - "renderSetup"
Cohesion: 0.15
Nodes (18): applyCfg(), chipHTML(), compAllowed(), compHome(), compRender(), enabledMods(), endSketch(), mapAllows() (+10 more)

### Community 8 - "satSchedule"
Cohesion: 0.29
Nodes (8): satBox(), satClamp(), satNote(), satPan(), satSchedule(), satTile(), satZoomAbs(), zoomCenter()

### Community 9 - "satRender"
Cohesion: 0.22
Nodes (9): dataToTile(), lv95ToData(), lv95ToWgs(), satFrame(), satPatch(), satRender(), tileToData(), toLV95() (+1 more)

### Community 10 - "fmtN"
Cohesion: 0.28
Nodes (9): bandLabel(), fmtK(), fmtN(), legendHTML(), popAnswer(), rankItems(), renderRank(), ringKm2() (+1 more)

### Community 12 - "layoutView"
Cohesion: 0.50
Nodes (4): applyDev(), detectDev(), layoutView(), zoomAt()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `lsGet`, `cantName`, `compLaunch`, `applyH`, `renderSetup`, `satRender`, `fmtN`, `layoutView`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `lsGet` to `app.js`, `draw`, `compLaunch`, `applyH`, `renderSetup`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.09475806451612903 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `draw`, `cantName`, `renderSetup`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.1471264367816092 - nodes in this community are weakly interconnected._
- **Should `lsGet` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._