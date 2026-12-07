# Graph Report - swiss-arena  (2026-12-07)

## Corpus Check
- 13 files · ~16,710 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .csv 6, (none) 1, .geojson 1)

## Summary
- 349 nodes · 886 edges · 20 communities (16 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4c3e36ba`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- cantName
- draw
- bootCv
- showQ
- compLaunch
- compInfo
- liveTick
- satSchedule
- fmtN
- fiLegend
- costruisci_dighe.py
- applyH
- pmDens
- pmMini
- tiInit
- modTap
- layoutView
- compRender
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
- `startLive()` --indirect_call--> `liveTick()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 12 → community 7_
- `fiTap()` --indirect_call--> `damAct()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 16_
- `findTz()` --calls--> `inRing()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 16 → community 15_
- `ringKm2()` --calls--> `fmtN()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 9 → community 16_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 12 → community 2_

## Import Cycles
- None detected.

## Communities (20 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (52): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+44 more)

### Community 1 - "cantName"
Cohesion: 0.23
Nodes (16): damAct(), damArt(), damTi(), fiLakesCH(), fiOpts(), fiQuestions(), fiShowQ(), fiWaterList() (+8 more)

### Community 2 - "draw"
Cohesion: 0.11
Nodes (39): clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes(), drawMeas(), drawModule() (+31 more)

### Community 3 - "bootCv"
Cohesion: 0.67
Nodes (3): bootCv(), loadScript(), setProg()

### Community 4 - "showQ"
Cohesion: 0.18
Nodes (16): aliasesOf(), answerUI(), capOf(), checkText(), core(), finishQ(), gResume(), gsIndex() (+8 more)

### Community 5 - "compLaunch"
Cohesion: 0.10
Nodes (36): applyLayers(), askLen(), baseLbl(), baseThumbs(), chipCounts(), compLaunch(), compTabTo(), endSketch() (+28 more)

### Community 7 - "liveTick"
Cohesion: 0.08
Nodes (36): analyze(), applyCfg(), camRot(), capture(), chipHTML(), defCfg(), enabledMods(), enterLocked() (+28 more)

### Community 8 - "satSchedule"
Cohesion: 0.16
Nodes (14): lv95ToData(), satBox(), satClamp(), satFit(), satFrame(), satNote(), satPan(), satPatch() (+6 more)

### Community 9 - "fmtN"
Cohesion: 0.29
Nodes (8): dataToTile(), fmtK(), gsCoord(), gsGo(), lv95ToWgs(), ringKm2(), showInfo(), toLV95()

### Community 11 - "costruisci_dighe.py"
Cohesion: 0.13
Nodes (4): rd(), iou(), warp(), rings_of()

### Community 12 - "applyH"
Cohesion: 0.16
Nodes (19): applyH(), applyRec(), buildLSH(), consistent(), easeH(), evMap(), grayOf(), inBox() (+11 more)

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "tiInit"
Cohesion: 0.22
Nodes (15): bboxOf(), findTi(), findTz(), lkInit(), parsePath(), railInit(), roadInit(), tiInit() (+7 more)

### Community 16 - "modTap"
Cohesion: 0.10
Nodes (37): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), damInfo(), fiAct(), fiDist() (+29 more)

### Community 17 - "layoutView"
Cohesion: 0.40
Nodes (5): applyDev(), detectDev(), layoutView(), zoomAt(), zoomCenter()

### Community 18 - "compRender"
Cohesion: 0.67
Nodes (3): compAllowed(), compHome(), compRender()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `showQ`, `compLaunch`, `liveTick`, `satSchedule`, `fmtN`, `applyH`, `tiInit`, `modTap`, `layoutView`, `compRender`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.031746031746031744 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `liveTick` to `app.js`, `draw`, `applyH`, `compLaunch`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.11470985155195682 - nodes in this community are weakly interconnected._
- **Why does `applyH()` connect `applyH` to `app.js`, `satSchedule`, `draw`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.10476190476190476 - nodes in this community are weakly interconnected._
- **Should `liveTick` be split into smaller, more focused modules?**
  _Cohesion score 0.07777777777777778 - nodes in this community are weakly interconnected._