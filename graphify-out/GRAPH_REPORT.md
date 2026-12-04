# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 4 files · ~9,196 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 278 nodes · 683 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `116d7d22`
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
- setMap
- satSchedule
- satRender
- layoutView
- compInfo
- pmDens
- pmMini
- regLegend

## God Nodes (most connected - your core abstractions)
1. `draw()` - 45 edges
2. `showResult()` - 16 edges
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
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 7_
- `showInfo()` --calls--> `toLV95()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 9 → community 1_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 2_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 9_

## Import Cycles
- None detected.

## Communities (16 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.09
Nodes (38): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), fiDist(), fiIntro(), fiLegend() (+30 more)

### Community 2 - "draw"
Cohesion: 0.16
Nodes (29): bboxOf(), clipSeg(), compact(), compFill(), draw(), drawLakes(), drawModule(), drawPois() (+21 more)

### Community 3 - "lsGet"
Cohesion: 0.13
Nodes (15): bootCv(), camRot(), capture(), chipHTML(), initialMapId(), loadScript(), lsGet(), openTeacher() (+7 more)

### Community 4 - "showQ"
Cohesion: 0.14
Nodes (24): aliasesOf(), answerUI(), capOf(), checkText(), core(), fiAct(), fiEx(), fiLakesCH() (+16 more)

### Community 5 - "compLaunch"
Cohesion: 0.11
Nodes (33): applyLayers(), baseLbl(), chipCounts(), compAllowed(), compHome(), compLaunch(), compRender(), compTabTo() (+25 more)

### Community 6 - "applyH"
Cohesion: 0.16
Nodes (19): applyH(), applyRec(), buildLSH(), consistent(), easeH(), evMap(), grayOf(), inBox() (+11 more)

### Community 7 - "setMap"
Cohesion: 0.12
Nodes (25): analyze(), applyCfg(), defCfg(), enabledMods(), enterLocked(), enterSat(), exitSat(), listCams() (+17 more)

### Community 8 - "satSchedule"
Cohesion: 0.29
Nodes (8): satBox(), satClamp(), satFit(), satNote(), satPan(), satSchedule(), satTile(), satZoomAbs()

### Community 9 - "satRender"
Cohesion: 0.22
Nodes (9): dataToTile(), lv95ToData(), lv95ToWgs(), satFrame(), satPatch(), satRender(), tileToData(), toLV95() (+1 more)

### Community 10 - "layoutView"
Cohesion: 0.40
Nodes (5): applyDev(), detectDev(), layoutView(), zoomAt(), zoomCenter()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `showQ`, `compLaunch`, `applyH`, `setMap`, `satRender`, `layoutView`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `setMap` to `app.js`, `draw`, `compLaunch`, `applyH`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.09246088193456614 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `showQ`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `lsGet` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `showQ` be split into smaller, more focused modules?**
  _Cohesion score 0.14130434782608695 - nodes in this community are weakly interconnected._