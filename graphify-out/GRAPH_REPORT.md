# Graph Report - swiss-arena  (2026-12-14)

## Corpus Check
- 13 files · ~16,942 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .csv 6, (none) 1, .geojson 1)

## Summary
- 354 nodes · 908 edges · 20 communities (17 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `79aaa379`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- cantName
- draw
- satSchedule
- showResult
- compLaunch
- compInfo
- liveTick
- tileToData
- lsSet
- checkText
- costruisci_dighe.py
- bootCv
- pmDens
- pmMini
- modTap
- popInfo
- tryPin
- applyCfg
- regLegend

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
  sorgenti/app.js → sorgenti/app.js  _Bridges community 3 → community 7_
- `fiOpts()` --indirect_call--> `damAct()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 15 → community 1_
- `popInfo()` --calls--> `findDist()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 15 → community 16_
- `gameTap()` --calls--> `findCant()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 15 → community 4_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 2_

## Import Cycles
- None detected.

## Communities (20 total, 3 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (52): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+44 more)

### Community 1 - "cantName"
Cohesion: 0.12
Nodes (29): cantName(), damArt(), damInfo(), fiAct(), fiDist(), fiEx(), fiIntro(), fiLakesCH() (+21 more)

### Community 2 - "draw"
Cohesion: 0.11
Nodes (39): clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes(), drawMeas(), drawModule() (+31 more)

### Community 3 - "satSchedule"
Cohesion: 0.18
Nodes (13): applyDev(), detectDev(), gsGo(), layoutView(), satBox(), satClamp(), satNote(), satPan() (+5 more)

### Community 4 - "showResult"
Cohesion: 0.16
Nodes (21): answerUI(), esc(), fmtT(), gameAsk(), gameTap(), gameTimer(), gEl(), gPause() (+13 more)

### Community 5 - "compLaunch"
Cohesion: 0.12
Nodes (28): applyLayers(), askLen(), baseLbl(), baseThumbs(), chipCounts(), compAllowed(), compHome(), compLaunch() (+20 more)

### Community 7 - "liveTick"
Cohesion: 0.10
Nodes (34): analyze(), applyH(), applyRec(), buildLSH(), consistent(), easeH(), enterLocked(), enterSat() (+26 more)

### Community 8 - "tileToData"
Cohesion: 0.67
Nodes (3): lv95ToData(), tileToData(), wgsToLv95()

### Community 9 - "lsSet"
Cohesion: 0.21
Nodes (13): camRot(), capture(), cfgPull(), cfgReq(), defCfg(), loadCfg(), lsGet(), lsSet() (+5 more)

### Community 10 - "checkText"
Cohesion: 0.53
Nodes (6): aliasesOf(), checkText(), core(), gsIndex(), lakeLabelPos(), norm()

### Community 11 - "costruisci_dighe.py"
Cohesion: 0.13
Nodes (4): rd(), iou(), warp(), rings_of()

### Community 12 - "bootCv"
Cohesion: 0.33
Nodes (6): bootCv(), initialMapId(), loadScript(), mapOK(), mapUI(), setProg()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "modTap"
Cohesion: 0.10
Nodes (32): bboxOf(), cantKm2(), capOf(), cityList(), compTap(), damAct(), damTi(), findCant() (+24 more)

### Community 16 - "popInfo"
Cohesion: 0.16
Nodes (19): bandLabel(), cDen(), cKm2(), dataToTile(), fmtD(), fmtK(), fmtN(), gsCoord() (+11 more)

### Community 17 - "tryPin"
Cohesion: 0.33
Nodes (6): chipHTML(), openTeacher(), pinHash(), pmSyncTeacher(), renderTeacherPanel(), tryPin()

### Community 18 - "applyCfg"
Cohesion: 0.50
Nodes (5): applyCfg(), enabledMods(), mapAllows(), pmClose(), pmSetVis()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `cantName`, `satSchedule`, `showResult`, `compLaunch`, `liveTick`, `modTap`, `popInfo`, `applyCfg`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.031746031746031744 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `liveTick` to `app.js`, `draw`, `compLaunch`, `lsSet`, `bootCv`, `applyCfg`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `cantName` be split into smaller, more focused modules?**
  _Cohesion score 0.12315270935960591 - nodes in this community are weakly interconnected._
- **Why does `applyH()` connect `liveTick` to `app.js`, `draw`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.11470985155195682 - nodes in this community are weakly interconnected._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.1164021164021164 - nodes in this community are weakly interconnected._