# Graph Report - swiss-arena  (2026-11-30)

## Corpus Check
- 3 files · ~7,917 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 267 nodes · 650 edges · 18 communities (14 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1ee6a7e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- applyCfg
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
- checkText
- fiLegend

## God Nodes (most connected - your core abstractions)
1. `draw()` - 44 edges
2. `setMap()` - 15 edges
3. `modTap()` - 14 edges
4. `applyH()` - 13 edges
5. `polyPath()` - 12 edges
6. `visible()` - 12 edges
7. `cantName()` - 12 edges
8. `compLaunch()` - 12 edges
9. `satRender()` - 11 edges
10. `liveTick()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `ringKm2()` --calls--> `fmtN()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 10 → community 1_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 1_
- `polyPath()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 2_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 9_
- `bootCv()` --calls--> `loadMap()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 6_

## Import Cycles
- None detected.

## Communities (18 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (47): ACT_LIST, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP, DB (+39 more)

### Community 1 - "modTap"
Cohesion: 0.12
Nodes (35): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), draw(), fiDist(), findCant() (+27 more)

### Community 2 - "draw"
Cohesion: 0.14
Nodes (26): bboxOf(), clipSeg(), compact(), compFill(), drawLakes(), drawModule(), drawPois(), drawRoads() (+18 more)

### Community 3 - "applyCfg"
Cohesion: 0.50
Nodes (5): applyCfg(), enabledMods(), mapAllows(), pmClose(), pmSetVis()

### Community 4 - "shuffle"
Cohesion: 0.20
Nodes (18): answerUI(), capOf(), fiAct(), fiLakesCH(), fiOpts(), fiQuestions(), fiShowQ(), fiWaterList() (+10 more)

### Community 5 - "compLaunch"
Cohesion: 0.12
Nodes (29): applyLayers(), chipCounts(), chipHTML(), compInfo(), compLaunch(), compLegend(), compTabTo(), endSketch() (+21 more)

### Community 6 - "applyH"
Cohesion: 0.11
Nodes (30): analyze(), applyH(), applyRec(), buildLSH(), consistent(), easeH(), enterLocked(), enterSat() (+22 more)

### Community 7 - "lsGet"
Cohesion: 0.12
Nodes (19): bootCv(), camRot(), capture(), defCfg(), initialMapId(), loadCfg(), loadScript(), lsGet() (+11 more)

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

### Community 16 - "checkText"
Cohesion: 0.70
Nodes (5): aliasesOf(), checkText(), core(), fiEx(), norm()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `modTap` to `app.js`, `draw`, `applyCfg`, `shuffle`, `compLaunch`, `applyH`, `layoutView`, `satRender`, `compRender`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.034482758620689655 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `applyH` to `app.js`, `modTap`, `applyCfg`, `compLaunch`, `lsGet`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.11932773109243698 - nodes in this community are weakly interconnected._
- **Why does `modTap()` connect `modTap` to `app.js`, `shuffle`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.11576354679802955 - nodes in this community are weakly interconnected._