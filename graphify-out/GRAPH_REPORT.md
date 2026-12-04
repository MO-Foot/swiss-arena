# Graph Report - swiss-arena  (2026-12-04)

## Corpus Check
- 4 files · ~9,380 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 282 nodes · 693 edges · 17 communities (14 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d1983d6a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- modTap
- draw
- lsGet
- shuffle
- compLaunch
- applyH
- compLaunch
- satSchedule
- satRender
- checkText
- lkInit
- pmDens
- pmMini
- compRender
- regLegend

## God Nodes (most connected - your core abstractions)
1. `draw()` - 45 edges
2. `showResult()` - 15 edges
3. `setMap()` - 15 edges
4. `modTap()` - 14 edges
5. `applyH()` - 13 edges
6. `polyPath()` - 12 edges
7. `visible()` - 12 edges
8. `cantName()` - 12 edges
9. `showQ()` - 12 edges
10. `compLaunch()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `startLive()` --indirect_call--> `liveTick()`  [INFERRED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 3_
- `draw()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 2_
- `satRender()` --calls--> `applyH()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 6 → community 9_
- `applyCfg()` --calls--> `draw()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 3_
- `compHome()` --calls--> `draw()`  [EXTRACTED]
  sorgenti/app.js → sorgenti/app.js  _Bridges community 2 → community 15_

## Import Cycles
- None detected.

## Communities (17 total, 3 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.03
Nodes (48): ACT_LIST, BASES, BR, CANT_AL, CAT_NAMES, CATS, CFG, COMP (+40 more)

### Community 1 - "modTap"
Cohesion: 0.08
Nodes (42): bandLabel(), cantKm2(), cantName(), cityList(), compTap(), dataToTile(), fiDist(), fiIntro() (+34 more)

### Community 2 - "draw"
Cohesion: 0.19
Nodes (25): clipSeg(), compact(), compFill(), draw(), drawLakes(), drawModule(), drawPois(), drawRoads() (+17 more)

### Community 3 - "lsGet"
Cohesion: 0.08
Nodes (35): analyze(), applyCfg(), bootCv(), camRot(), capture(), defCfg(), enabledMods(), enterLocked() (+27 more)

### Community 4 - "shuffle"
Cohesion: 0.33
Nodes (11): fiAct(), fiLakesCH(), fiOpts(), fiQuestions(), fiWaterList(), itemsFor(), makeQuestions(), popQuestions() (+3 more)

### Community 5 - "compLaunch"
Cohesion: 0.16
Nodes (23): answerUI(), capOf(), esc(), fiShowQ(), fmtT(), gameAsk(), gameTimer(), gEl() (+15 more)

### Community 6 - "applyH"
Cohesion: 0.16
Nodes (19): applyH(), applyRec(), buildLSH(), consistent(), easeH(), evMap(), grayOf(), inBox() (+11 more)

### Community 7 - "compLaunch"
Cohesion: 0.12
Nodes (25): applyLayers(), baseLbl(), chipCounts(), chipHTML(), compInfo(), compLaunch(), compLegend(), compTabTo() (+17 more)

### Community 8 - "satSchedule"
Cohesion: 0.20
Nodes (10): applyDev(), detectDev(), layoutView(), satBox(), satClamp(), satFit(), satPan(), satZoomAbs() (+2 more)

### Community 9 - "satRender"
Cohesion: 0.25
Nodes (9): lv95ToData(), satFrame(), satNote(), satPatch(), satRender(), satSchedule(), satTile(), tileToData() (+1 more)

### Community 10 - "checkText"
Cohesion: 0.70
Nodes (5): aliasesOf(), checkText(), core(), fiEx(), norm()

### Community 12 - "lkInit"
Cohesion: 0.67
Nodes (4): bboxOf(), lkInit(), parsePath(), roadInit()

### Community 13 - "pmDens"
Cohesion: 0.67
Nodes (3): pmDens(), pmFeat(), polyArea()

### Community 15 - "compRender"
Cohesion: 0.67
Nodes (3): compAllowed(), compHome(), compRender()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `draw()` connect `draw` to `app.js`, `modTap`, `lsGet`, `compLaunch`, `applyH`, `compLaunch`, `satSchedule`, `satRender`, `compRender`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Why does `setMap()` connect `lsGet` to `app.js`, `draw`, `compLaunch`, `applyH`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `modTap` be split into smaller, more focused modules?**
  _Cohesion score 0.08013937282229965 - nodes in this community are weakly interconnected._
- **Why does `showResult()` connect `compLaunch` to `app.js`, `modTap`, `draw`, `compLaunch`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `lsGet` be split into smaller, more focused modules?**
  _Cohesion score 0.08067226890756303 - nodes in this community are weakly interconnected._
- **Should `compLaunch` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._