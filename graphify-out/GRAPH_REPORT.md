# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 5 files · ~10,495 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .csv 6, (none) 1)

## Summary
- 306 nodes · 767 edges · 15 communities (13 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b97f94b5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- gsCoord
- showQ
- compLaunch
- applyCfg
- liveTick
- satSchedule
- syncBase
- satRender
- costruisci_dighe.py
- layoutView
- pmDens
- pmMini

## God Nodes (most connected - your core abstractions)
1. `draw()` - 51 edges
2. `showResult()` - 15 edges
3. `setMap()` - 15 edges
4. `cantName()` - 14 edges
5. `modTap()` - 14 edges
6. `applyH()` - 13 edges
7. `polyPath()` - 12 edges
8. `visible()` - 12 edges
9. `proj()` - 12 edges
10. `showQ()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `satSchedule()` --indirect_call--> `satRender()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 8 → community 10_
- `damTi()` --calls--> `findCant()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 4_
- `showInfo()` --calls--> `toLV95()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 3 → community 1_
- `consistent()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 7_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 10_

## Import Cycles
- None detected.

## Communities (15 total, 2 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.09
Nodes (38): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), damInfo(), findCant(), findCom() (+30 more)

### Community 2 - "draw"
Cohesion: 0.12
Nodes (38): applyH(), bboxOf(), clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes() (+30 more)

### Community 3 - "gsCoord"
Cohesion: 0.67
Nodes (4): dataToTile(), gsCoord(), lv95ToWgs(), toLV95()

### Community 4 - "showQ"
Cohesion: 0.12
Nodes (29): aliasesOf(), checkText(), core(), damAct(), damArt(), damTi(), fiAct(), fiDist() (+21 more)

### Community 5 - "compLaunch"
Cohesion: 0.11
Nodes (34): answerUI(), applyLayers(), askLen(), capOf(), chipCounts(), compInfo(), compLaunch(), compLegend() (+26 more)

### Community 6 - "applyCfg"
Cohesion: 0.13
Nodes (21): applyCfg(), chipHTML(), compAllowed(), compHome(), compRender(), enabledMods(), endSketch(), mapAllows() (+13 more)

### Community 7 - "liveTick"
Cohesion: 0.06
Nodes (45): analyze(), applyRec(), bootCv(), buildLSH(), camRot(), capture(), consistent(), defCfg() (+37 more)

### Community 8 - "satSchedule"
Cohesion: 0.32
Nodes (8): gsGo(), satBox(), satClamp(), satFit(), satPan(), satSchedule(), satZoomAbs(), zoomCenter()

### Community 9 - "syncBase"
Cohesion: 0.67
Nodes (3): baseLbl(), baseThumbs(), syncBase()

### Community 10 - "satRender"
Cohesion: 0.25
Nodes (8): lv95ToData(), satFrame(), satNote(), satPatch(), satRender(), satTile(), tileToData(), wgsToLv95()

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

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `showQ`, `compLaunch`, `applyCfg`, `liveTick`, `satSchedule`, `satRender`, `layoutView`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `liveTick` to `app.js`, `draw`, `compLaunch`, `applyCfg`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.08677098150782361 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `applyCfg`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `draw` be split into smaller, more focused modules?**
  _Cohesion score 0.1166429587482219 - nodes in this community are weakly interconnected._
- **Should `showQ` be split into smaller, more focused modules?**
  _Cohesion score 0.1206896551724138 - nodes in this community are weakly interconnected._