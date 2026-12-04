# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 5 files · ~10,564 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .csv 6, (none) 1)

## Summary
- 308 nodes · 772 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ad3d97c2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- lsGet
- shuffle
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
- lkInit
- bootCv

## God Nodes (most connected - your core abstractions)
1. `draw()` - 52 edges
2. `showResult()` - 15 edges
3. `setMap()` - 15 edges
4. `cantName()` - 14 edges
5. `modTap()` - 14 edges
6. `applyH()` - 13 edges
7. `polyPath()` - 13 edges
8. `visible()` - 12 edges
9. `proj()` - 12 edges
10. `showQ()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `fiTap()` --indirect_call--> `damAct()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 4 → community 1_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 2_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 8_
- `bootCv()` --calls--> `initialMapId()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 16 → community 3_
- `bootCv()` --calls--> `loadMap()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 16 → community 7_

## Import Cycles
- None detected.

## Communities (17 total, 2 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.08
Nodes (44): aliasesOf(), cantKm2(), cantName(), checkText(), cityList(), compTap(), core(), damArt() (+36 more)

### Community 2 - "draw"
Cohesion: 0.13
Nodes (34): clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes(), drawMeas(), drawModule() (+26 more)

### Community 3 - "lsGet"
Cohesion: 0.25
Nodes (9): camRot(), capture(), defCfg(), initialMapId(), loadCfg(), lsGet(), mapOK(), mapUI() (+1 more)

### Community 4 - "shuffle"
Cohesion: 0.27
Nodes (14): damAct(), damTi(), fiLakesCH(), fiOpts(), fiQuestions(), fiShowQ(), fiWaterList(), itemsFor() (+6 more)

### Community 5 - "compLaunch"
Cohesion: 0.09
Nodes (37): answerUI(), applyLayers(), askLen(), baseLbl(), baseThumbs(), capOf(), chipCounts(), compInfo() (+29 more)

### Community 6 - "applyCfg"
Cohesion: 0.15
Nodes (18): applyCfg(), chipHTML(), compAllowed(), compHome(), compRender(), enabledMods(), endSketch(), mapAllows() (+10 more)

### Community 7 - "liveTick"
Cohesion: 0.11
Nodes (31): analyze(), applyH(), applyRec(), buildLSH(), consistent(), easeH(), enterLocked(), enterSat() (+23 more)

### Community 8 - "satRender"
Cohesion: 0.10
Nodes (26): bandLabel(), dataToTile(), fmtK(), fmtN(), gsCoord(), gsGo(), legendHTML(), lv95ToWgs() (+18 more)

### Community 9 - "lsSet"
Cohesion: 0.25
Nodes (8): lsSet(), openTeacher(), pinHash(), pmReadTeacher(), saveCfg(), setBar(), setStyle(), tryPin()

### Community 10 - "tileToData"
Cohesion: 0.67
Nodes (3): lv95ToData(), tileToData(), wgsToLv95()

### Community 12 - "layoutView"
Cohesion: 0.67
Nodes (3): applyDev(), detectDev(), layoutView()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "lkInit"
Cohesion: 0.67
Nodes (4): bboxOf(), lkInit(), parsePath(), roadInit()

### Community 16 - "bootCv"
Cohesion: 0.67
Nodes (3): bootCv(), loadScript(), setProg()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `compLaunch`, `applyCfg`, `liveTick`, `satRender`, `layoutView`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `liveTick` to `app.js`, `draw`, `lsGet`, `compLaunch`, `applyCfg`, `lsSet`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `applyCfg`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.1319073083778966 - nodes in this community are weakly interconnected._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.0945945945945946 - nodes in this community are weakly interconnected._