# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 4 files · ~9,104 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 272 nodes · 661 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01bbf611`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- applyCfg
- showQ
- compLaunch
- applyH
- lsGet
- layoutView
- satRender
- compRender
- fiLegend
- pmDens
- pmMini
- regLegend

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
- `showInfo()` --calls--> `toLV95()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 9 → community 1_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 2_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 9_
- `bootCv()` --calls--> `loadMap()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 7 → community 6_
- `applyCfg()` --calls--> `draw()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 3_

## Import Cycles
- None detected.

## Communities (16 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.08
Nodes (42): bandLabel(), cantKm2(), cantName(), chipHTML(), cityList(), compInfo(), compLegend(), compTap() (+34 more)

### Community 2 - "draw"
Cohesion: 0.16
Nodes (29): bboxOf(), clipSeg(), compact(), compFill(), draw(), drawLakes(), drawModule(), drawPois() (+21 more)

### Community 3 - "applyCfg"
Cohesion: 0.29
Nodes (8): applyCfg(), enabledMods(), mapAllows(), openTeacher(), pmClose(), pmSetVis(), pmSyncTeacher(), renderTeacherPanel()

### Community 4 - "showQ"
Cohesion: 0.14
Nodes (24): aliasesOf(), answerUI(), capOf(), checkText(), core(), fiAct(), fiEx(), fiLakesCH() (+16 more)

### Community 5 - "compLaunch"
Cohesion: 0.16
Nodes (23): applyLayers(), baseLbl(), chipCounts(), compLaunch(), compTabTo(), endSketch(), fmtT(), gameTimer() (+15 more)

### Community 6 - "applyH"
Cohesion: 0.11
Nodes (30): analyze(), applyH(), applyRec(), buildLSH(), consistent(), easeH(), enterLocked(), enterSat() (+22 more)

### Community 7 - "lsGet"
Cohesion: 0.12
Nodes (18): bootCv(), camRot(), capture(), defCfg(), initialMapId(), loadCfg(), loadScript(), lsGet() (+10 more)

### Community 8 - "layoutView"
Cohesion: 0.20
Nodes (10): applyDev(), detectDev(), layoutView(), satBox(), satClamp(), satFit(), satPan(), satZoomAbs() (+2 more)

### Community 9 - "satRender"
Cohesion: 0.18
Nodes (12): dataToTile(), lv95ToData(), lv95ToWgs(), satFrame(), satNote(), satPatch(), satRender(), satSchedule() (+4 more)

### Community 10 - "compRender"
Cohesion: 0.67
Nodes (3): compAllowed(), compHome(), compRender()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `applyCfg`, `showQ`, `compLaunch`, `applyH`, `layoutView`, `satRender`, `compRender`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `applyH` to `app.js`, `draw`, `applyCfg`, `compLaunch`, `lsGet`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.08130081300813008 - nodes in this community are weakly interconnected._
- **Why does `modTap()` connect `modTap` to `app.js`, `draw`, `showQ`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `showQ` be split into smaller, more focused modules?**
  _Cohesion score 0.14130434782608695 - nodes in this community are weakly interconnected._
- **Should `applyH` be split into smaller, more focused modules?**
  _Cohesion score 0.1103448275862069 - nodes in this community are weakly interconnected._