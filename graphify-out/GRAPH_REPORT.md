# Graph Report - swiss-arena  (2026-12-07)

## Corpus Check
- 8 files · ~11,415 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .csv 6, (none) 1, .geojson 1)

## Summary
- 335 nodes · 850 edges · 19 communities (17 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `16e23b79`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- cantName
- draw
- loadMap
- showQ
- compLaunch
- applyCfg
- liveTick
- satSchedule
- fmtN
- tileToData
- costruisci_dighe.py
- recognize
- pmDens
- pmMini
- tiInit
- modTap
- layoutView
- compRender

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
  sorgenti/app.js → sorgenti/app.js  _Bridges community 8 → community 2_
- `findTi()` --calls--> `findCom()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 16 → community 15_
- `damInfo()` --calls--> `findCant()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 16 → community 1_
- `consistent()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 7_
- `loadMap()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 3_

## Import Cycles
- None detected.

## Communities (19 total, 2 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (51): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+43 more)

### Community 1 - "cantName"
Cohesion: 0.13
Nodes (28): cantName(), damAct(), damArt(), damInfo(), fiAct(), fiDist(), fiEx(), fiIntro() (+20 more)

### Community 2 - "draw"
Cohesion: 0.09
Nodes (47): applyH(), clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes(), drawMeas() (+39 more)

### Community 3 - "loadMap"
Cohesion: 0.33
Nodes (6): bootCv(), inBox(), initialMapId(), loadMap(), loadScript(), setProg()

### Community 4 - "showQ"
Cohesion: 0.23
Nodes (13): aliasesOf(), answerUI(), capOf(), checkText(), core(), gResume(), norm(), opts4() (+5 more)

### Community 5 - "compLaunch"
Cohesion: 0.11
Nodes (35): applyLayers(), askLen(), baseLbl(), baseThumbs(), chipCounts(), compLaunch(), compTabTo(), endSketch() (+27 more)

### Community 6 - "applyCfg"
Cohesion: 0.20
Nodes (11): applyCfg(), chipHTML(), enabledMods(), mapAllows(), openTeacher(), pmClose(), pmSetVis(), pmSyncTeacher() (+3 more)

### Community 7 - "liveTick"
Cohesion: 0.09
Nodes (33): analyze(), applyRec(), camRot(), capture(), consistent(), defCfg(), easeH(), enterSat() (+25 more)

### Community 8 - "satSchedule"
Cohesion: 0.24
Nodes (10): gsGo(), satBox(), satClamp(), satFit(), satNote(), satPan(), satSchedule(), satTile() (+2 more)

### Community 9 - "fmtN"
Cohesion: 0.25
Nodes (11): bandLabel(), dataToTile(), fmtK(), fmtN(), gsCoord(), legendHTML(), lv95ToWgs(), popAnswer() (+3 more)

### Community 10 - "tileToData"
Cohesion: 0.67
Nodes (3): lv95ToData(), tileToData(), wgsToLv95()

### Community 12 - "recognize"
Cohesion: 0.33
Nodes (6): buildLSH(), keyOf(), matchLSH(), mul3(), pop32(), recognize()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "tiInit"
Cohesion: 0.20
Nodes (14): bboxOf(), findTi(), lkInit(), parsePath(), railInit(), roadInit(), tiInit(), tiIntro() (+6 more)

### Community 16 - "modTap"
Cohesion: 0.10
Nodes (28): cantKm2(), cityList(), compInfo(), compLegend(), compTap(), damTi(), findCant(), findCom() (+20 more)

### Community 17 - "layoutView"
Cohesion: 0.50
Nodes (4): applyDev(), detectDev(), layoutView(), zoomAt()

### Community 18 - "compRender"
Cohesion: 0.67
Nodes (3): compAllowed(), compHome(), compRender()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `cantName`, `showQ`, `compLaunch`, `applyCfg`, `liveTick`, `satSchedule`, `fmtN`, `recognize`, `tiInit`, `modTap`, `layoutView`, `compRender`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03225806451612903 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `liveTick` to `app.js`, `draw`, `loadMap`, `compLaunch`, `applyCfg`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `cantName` be split into smaller, more focused modules?**
  _Cohesion score 0.13227513227513227 - nodes in this community are weakly interconnected._
- **Why does `applyH()` connect `draw` to `app.js`, `loadMap`, `recognize`, `liveTick`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.09250693802035152 - nodes in this community are weakly interconnected._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._