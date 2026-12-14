# Graph Report - swiss-arena  (2026-12-14)

## Corpus Check
- 13 files · ~16,832 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .csv 6, (none) 1, .geojson 1)

## Summary
- 352 nodes · 899 edges · 18 communities (15 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a2d8ec5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- cantName
- draw
- satSchedule
- showQ
- compLaunch
- compInfo
- liveTick
- satSchedule
- gsCoord
- fiLegend
- costruisci_dighe.py
- matchLSH
- pmDens
- pmMini
- tiInit
- modTap
- layoutView

## God Nodes (most connected - your core abstractions)
1. `draw()` - 56 edges
2. `applyH()` - 15 edges
3. `modTap()` - 15 edges
4. `showResult()` - 15 edges
5. `setMap()` - 15 edges
6. `polyPath()` - 14 edges
7. `visible()` - 14 edges
8. `cantName()` - 14 edges
9. `proj()` - 13 edges
10. `showQ()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `satSchedule()` --indirect_call--> `satRender()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 3 → community 8_
- `fiTap()` --indirect_call--> `damAct()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 16_
- `findCom()` --calls--> `inRing()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 16 → community 15_
- `showInfo()` --calls--> `toLV95()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 9 → community 16_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 2_

## Import Cycles
- None detected.

## Communities (18 total, 3 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (52): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+44 more)

### Community 1 - "cantName"
Cohesion: 0.23
Nodes (16): damAct(), damArt(), damTi(), fiLakesCH(), fiOpts(), fiQuestions(), fiShowQ(), fiWaterList() (+8 more)

### Community 2 - "draw"
Cohesion: 0.11
Nodes (40): clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes(), drawMeas(), drawModule() (+32 more)

### Community 3 - "satSchedule"
Cohesion: 0.32
Nodes (8): gsGo(), satBox(), satClamp(), satFit(), satPan(), satSchedule(), satZoomAbs(), zoomCenter()

### Community 4 - "showQ"
Cohesion: 0.22
Nodes (14): aliasesOf(), answerUI(), capOf(), checkText(), core(), finishQ(), gResume(), norm() (+6 more)

### Community 5 - "compLaunch"
Cohesion: 0.08
Nodes (42): applyLayers(), askLen(), baseLbl(), baseThumbs(), chipCounts(), chipHTML(), compAllowed(), compHome() (+34 more)

### Community 7 - "liveTick"
Cohesion: 0.06
Nodes (51): analyze(), applyCfg(), applyH(), applyRec(), bootCv(), camRot(), capture(), consistent() (+43 more)

### Community 8 - "satSchedule"
Cohesion: 0.25
Nodes (8): lv95ToData(), satFrame(), satNote(), satPatch(), satRender(), satTile(), tileToData(), wgsToLv95()

### Community 9 - "gsCoord"
Cohesion: 0.67
Nodes (4): dataToTile(), gsCoord(), lv95ToWgs(), toLV95()

### Community 11 - "costruisci_dighe.py"
Cohesion: 0.13
Nodes (4): rd(), iou(), warp(), rings_of()

### Community 12 - "matchLSH"
Cohesion: 0.50
Nodes (4): buildLSH(), keyOf(), matchLSH(), pop32()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "tiInit"
Cohesion: 0.18
Nodes (17): bboxOf(), cityList(), findCom(), findTi(), findTz(), lkInit(), parsePath(), railInit() (+9 more)

### Community 16 - "modTap"
Cohesion: 0.08
Nodes (44): bandLabel(), cantKm2(), cantName(), cDen(), cKm2(), compTap(), damInfo(), fiAct() (+36 more)

### Community 17 - "layoutView"
Cohesion: 0.50
Nodes (4): applyDev(), detectDev(), layoutView(), zoomAt()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `satSchedule`, `showQ`, `compLaunch`, `liveTick`, `satSchedule`, `tiInit`, `modTap`, `layoutView`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.031746031746031744 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `liveTick` to `app.js`, `draw`, `compLaunch`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.10897435897435898 - nodes in this community are weakly interconnected._
- **Why does `applyH()` connect `liveTick` to `app.js`, `satSchedule`, `draw`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.08362369337979095 - nodes in this community are weakly interconnected._
- **Should `liveTick` be split into smaller, more focused modules?**
  _Cohesion score 0.0611764705882353 - nodes in this community are weakly interconnected._