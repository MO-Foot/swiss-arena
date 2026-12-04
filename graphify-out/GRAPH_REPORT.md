# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 4 files · ~9,075 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 270 nodes · 658 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3d94f0ce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- showQ
- cantName
- compLaunch
- applyH
- lsGet
- layoutView
- satRender
- applyDev
- pmDens
- pmMini
- regLegend
- checkText

## God Nodes (most connected - your core abstractions)
1. `draw()` - 44 edges
2. `setMap()` - 15 edges
3. `modTap()` - 14 edges
4. `applyH()` - 13 edges
5. `polyPath()` - 12 edges
6. `visible()` - 12 edges
7. `cantName()` - 12 edges
8. `showQ()` - 12 edges
9. `compLaunch()` - 12 edges
10. `satRender()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `satSchedule()` --indirect_call--> `satRender()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 8 → community 9_
- `popInfo()` --calls--> `findDist()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 4_
- `gameTap()` --calls--> `findCant()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 3_
- `showInfo()` --calls--> `toLV95()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 9 → community 4_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 2_

## Import Cycles
- None detected.

## Communities (16 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (47): ACT_LIST, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP, DB (+39 more)

### Community 1 - "modTap"
Cohesion: 0.13
Nodes (25): cantKm2(), cityList(), compTap(), fiDist(), fiIntro(), fiLegend(), findCant(), findCom() (+17 more)

### Community 2 - "draw"
Cohesion: 0.14
Nodes (30): bboxOf(), clipSeg(), compact(), compFill(), draw(), drawLakes(), drawModule(), drawPois() (+22 more)

### Community 3 - "showQ"
Cohesion: 0.23
Nodes (13): answerUI(), capOf(), fmtT(), gameTap(), gameTimer(), gEl(), gPause(), gResume() (+5 more)

### Community 4 - "cantName"
Cohesion: 0.14
Nodes (25): bandLabel(), cantName(), fiAct(), fiLakesCH(), fiOpts(), fiQuestions(), fiShowQ(), fiWaterList() (+17 more)

### Community 5 - "compLaunch"
Cohesion: 0.11
Nodes (28): applyCfg(), applyLayers(), chipCounts(), compAllowed(), compHome(), compInfo(), compLaunch(), compLegend() (+20 more)

### Community 6 - "applyH"
Cohesion: 0.11
Nodes (30): analyze(), applyH(), applyRec(), buildLSH(), consistent(), easeH(), enterLocked(), enterSat() (+22 more)

### Community 7 - "lsGet"
Cohesion: 0.09
Nodes (24): bootCv(), camRot(), capture(), chipHTML(), defCfg(), initialMapId(), loadCfg(), loadScript() (+16 more)

### Community 8 - "layoutView"
Cohesion: 0.25
Nodes (9): satBox(), satClamp(), satFit(), satNote(), satPan(), satSchedule(), satTile(), satZoomAbs() (+1 more)

### Community 9 - "satRender"
Cohesion: 0.22
Nodes (9): dataToTile(), lv95ToData(), lv95ToWgs(), satFrame(), satPatch(), satRender(), tileToData(), toLV95() (+1 more)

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

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `showQ`, `cantName`, `compLaunch`, `applyH`, `satRender`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.034482758620689655 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `applyH` to `app.js`, `draw`, `compLaunch`, `lsGet`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.12666666666666668 - nodes in this community are weakly interconnected._
- **Why does `modTap()` connect `modTap` to `app.js`, `draw`, `showQ`, `cantName`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.14482758620689656 - nodes in this community are weakly interconnected._
- **Should `cantName` be split into smaller, more focused modules?**
  _Cohesion score 0.13666666666666666 - nodes in this community are weakly interconnected._