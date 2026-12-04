# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 5 files · ~9,868 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .csv 6, (none) 1)

## Summary
- 295 nodes · 733 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d94f2265`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- lsGet
- showQ
- compLaunch
- lkInit
- liveTick
- satRender
- popInfo
- costruisci_dighe.py
- layoutView
- pmDens
- pmMini
- fiLegend
- regLegend

## God Nodes (most connected - your core abstractions)
1. `draw()` - 47 edges
2. `showResult()` - 15 edges
3. `setMap()` - 15 edges
4. `modTap()` - 14 edges
5. `applyH()` - 13 edges
6. `cantName()` - 13 edges
7. `polyPath()` - 12 edges
8. `visible()` - 12 edges
9. `showQ()` - 12 edges
10. `compLaunch()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `startLive()` --indirect_call--> `liveTick()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 3_
- `popInfo()` --calls--> `findDist()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 1 → community 9_
- `showInfo()` --calls--> `toLV95()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 8 → community 9_
- `consistent()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 7_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 8_

## Import Cycles
- None detected.

## Communities (16 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.09
Nodes (45): cantKm2(), cantName(), cityList(), compTap(), damAct(), damArt(), damInfo(), damTi() (+37 more)

### Community 2 - "draw"
Cohesion: 0.16
Nodes (29): applyH(), clipSeg(), compact(), compFill(), draw(), drawDams(), drawLakes(), drawModule() (+21 more)

### Community 3 - "lsGet"
Cohesion: 0.08
Nodes (34): analyze(), applyCfg(), camRot(), capture(), defCfg(), enabledMods(), enterLocked(), enterSat() (+26 more)

### Community 4 - "showQ"
Cohesion: 0.27
Nodes (11): aliasesOf(), answerUI(), capOf(), checkText(), core(), gResume(), norm(), opts4() (+3 more)

### Community 5 - "compLaunch"
Cohesion: 0.08
Nodes (42): applyLayers(), askLen(), baseLbl(), chipCounts(), chipHTML(), compAllowed(), compHome(), compInfo() (+34 more)

### Community 6 - "lkInit"
Cohesion: 0.67
Nodes (4): bboxOf(), lkInit(), parsePath(), roadInit()

### Community 7 - "liveTick"
Cohesion: 0.12
Nodes (20): applyRec(), bootCv(), buildLSH(), consistent(), easeH(), grayOf(), inBox(), inv3() (+12 more)

### Community 8 - "satRender"
Cohesion: 0.18
Nodes (12): dataToTile(), lv95ToData(), lv95ToWgs(), satFrame(), satNote(), satPatch(), satRender(), satSchedule() (+4 more)

### Community 9 - "popInfo"
Cohesion: 0.27
Nodes (10): bandLabel(), fmtK(), fmtN(), klass(), legendHTML(), popAnswer(), popInfo(), rankOf() (+2 more)

### Community 12 - "layoutView"
Cohesion: 0.20
Nodes (10): applyDev(), detectDev(), layoutView(), satBox(), satClamp(), satFit(), satPan(), satZoomAbs() (+2 more)

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `lsGet`, `showQ`, `compLaunch`, `liveTick`, `satRender`, `popInfo`, `layoutView`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `lsGet` to `app.js`, `draw`, `compLaunch`, `liveTick`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.08585858585858586 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `showQ`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `lsGet` be split into smaller, more focused modules?**
  _Cohesion score 0.08377896613190731 - nodes in this community are weakly interconnected._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.08478513356562137 - nodes in this community are weakly interconnected._