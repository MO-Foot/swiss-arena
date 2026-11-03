# Graph Report - swiss-arena  (2026-11-03)

## Corpus Check
- 3 files · ~7,792 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 264 nodes · 637 edges · 16 communities (13 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d26a626c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- setMap
- shuffle
- compLaunch
- applyH
- lsGet
- layoutView
- satRender
- showInfo
- compRender
- pmDens
- pmMini
- regLegend

## God Nodes (most connected - your core abstractions)
1. `draw()` - 43 edges
2. `setMap()` - 15 edges
3. `modTap()` - 14 edges
4. `applyH()` - 13 edges
5. `polyPath()` - 12 edges
6. `visible()` - 12 edges
7. `compLaunch()` - 12 edges
8. `satRender()` - 11 edges
9. `liveTick()` - 11 edges
10. `cantName()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `startLive()` --indirect_call--> `liveTick()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 3_
- `ringKm2()` --calls--> `fmtN()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 10 → community 1_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 2_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 9_
- `bootCv()` --calls--> `loadMap()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 6_

## Import Cycles
- None detected.

## Communities (16 total, 3 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (47): ACT_LIST, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP, DB (+39 more)

### Community 1 - "modTap"
Cohesion: 0.10
Nodes (34): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), fiDist(), fiIntro(), fiLegend() (+26 more)

### Community 2 - "draw"
Cohesion: 0.16
Nodes (29): bboxOf(), clipSeg(), compact(), compFill(), draw(), drawLakes(), drawModule(), drawPois() (+21 more)

### Community 3 - "setMap"
Cohesion: 0.12
Nodes (25): analyze(), applyCfg(), defCfg(), enabledMods(), enterLocked(), enterSat(), exitSat(), listCams() (+17 more)

### Community 4 - "shuffle"
Cohesion: 0.14
Nodes (24): aliasesOf(), answerUI(), capOf(), checkText(), core(), fiAct(), fiEx(), fiLakesCH() (+16 more)

### Community 5 - "compLaunch"
Cohesion: 0.16
Nodes (22): applyLayers(), chipCounts(), compInfo(), compLaunch(), compLegend(), compTabTo(), endSketch(), legendHTML() (+14 more)

### Community 6 - "applyH"
Cohesion: 0.16
Nodes (19): applyH(), applyRec(), buildLSH(), consistent(), easeH(), evMap(), grayOf(), inBox() (+11 more)

### Community 7 - "lsGet"
Cohesion: 0.15
Nodes (13): bootCv(), camRot(), capture(), chipHTML(), initialMapId(), loadScript(), lsGet(), openTeacher() (+5 more)

### Community 8 - "layoutView"
Cohesion: 0.20
Nodes (10): applyDev(), detectDev(), layoutView(), satBox(), satClamp(), satFit(), satPan(), satZoomAbs() (+2 more)

### Community 9 - "satRender"
Cohesion: 0.25
Nodes (9): lv95ToData(), satFrame(), satNote(), satPatch(), satRender(), satSchedule(), satTile(), tileToData() (+1 more)

### Community 10 - "showInfo"
Cohesion: 0.33
Nodes (6): dataToTile(), fmtK(), lv95ToWgs(), ringKm2(), showInfo(), toLV95()

### Community 12 - "compRender"
Cohesion: 0.67
Nodes (3): compAllowed(), compHome(), compRender()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `setMap`, `shuffle`, `compLaunch`, `applyH`, `layoutView`, `satRender`, `compRender`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.034482758620689655 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `setMap` to `app.js`, `draw`, `compLaunch`, `applyH`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.10338680926916222 - nodes in this community are weakly interconnected._
- **Why does `modTap()` connect `modTap` to `app.js`, `draw`, `shuffle`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `setMap` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._
- **Should `shuffle` be split into smaller, more focused modules?**
  _Cohesion score 0.14130434782608695 - nodes in this community are weakly interconnected._