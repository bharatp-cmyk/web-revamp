---
{
 "title": "Fabric Planning Analytics for Garment Production Teams",
 "tag": "Retail · Garment production",
 "summary": "Fabric is the largest cost in garment making, and cut plans depended on a few expert planners. Tibil built an optimisation engine that generates factory-ready cut plans in under a minute.",
 "sector": "retail",
 "industry": "Retail",
 "function": "Operations",
 "service": "Data science",
 "featured": true,
 "date": "2026-10-28",
 "visual": "grid",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "An order becomes a cut plan, then cut fabric on the floor. The engine serves each step.",
  "shape": "ladder",
  "nodes": [
   "Order",
   "Planner",
   "Factory unit",
   "Cutting floor"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "A garment manufacturer running multiple factory units."
   },
   {
    "label": "End users",
    "text": "Cutting floor teams who need clear, executable instructions."
   },
   {
    "label": "Teams using the data",
    "text": "Production planners and factory managers."
   }
  ]
 },
 "challenge": {
  "title": "Expertise Didn’t Scale",
  "subtitle": "Plan quality depended on who was planning, and one planner could handle about 20 plans a day.",
  "story": [
   "An order arrives with sizes, quantities and fabric limits.",
   "An expert planner works it out by hand, taking most of a day.",
   "Plans differ by planner and unit, and extra fabric is wasted."
  ],
  "problems": [
   {
    "title": "Manual Planning Bottleneck",
    "text": "Plans depended on individual expertise, so quality varied."
   },
   {
    "title": "Fabric Waste",
    "text": "Without optimisation, manual plans wasted more of the largest cost."
   },
   {
    "title": "Slow and Risky",
    "text": "About 20 plans a day per planner delayed production starts."
   }
  ],
  "objectives": [
   "Digitise expert planning knowledge",
   "Maximise fabric yield",
   "Respect each factory’s physical limits",
   "Cut planning time from days to minutes"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "An optimisation engine that combines rule-based logic with heuristic search, behind a planning control tower.",
  "verb": "Built",
  "visual": "grid",
  "features": [
   {
    "title": "Plan Generator",
    "text": "Creates the most fabric-efficient cut order of sizes and plies."
   },
   {
    "title": "Constraint Validator",
    "text": "Checks every plan against table length, ply height and machine types."
   },
   {
    "title": "Scenario Comparison",
    "text": "What-if runs for fabric width and lay height against wastage and cost."
   }
  ],
  "screen": {
   "title": "Cut plan · Order 7781",
   "rows": [
    {
     "label": "Lay 1",
     "value": "S×2 M×3 L×1",
     "pct": 0
    },
    {
     "label": "Lay 2",
     "value": "M×2 L×2 XL×2",
     "pct": 0
    },
    {
     "label": "Lay 3",
     "value": "S×1 XL×3",
     "pct": 0
    },
    {
     "label": "Utilisation",
     "value": "Optimised",
     "pct": 0
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From order requirements to digital cutting instructions.",
  "steps": [
   {
    "title": "Ingest",
    "text": "Order requirements, fabric constraints and machine specs enter the engine."
   },
   {
    "title": "Search",
    "text": "A heuristic model evaluates millions of layout and cut combinations."
   },
   {
    "title": "Constrain",
    "text": "Factory-specific limits keep every plan executable on the floor."
   },
   {
    "title": "Compare",
    "text": "Planners run scenarios and pick the best plan."
   },
   {
    "title": "Dispatch",
    "text": "Plans become digital instruction sheets for the cutting floor."
   }
  ],
  "panel": {
   "kind": "technology",
   "title": "Technology",
   "items": [
    "Heuristic optimisation model",
    "Config-driven service",
    "Orders processed in under 60 seconds",
    "One-click dispatch"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Planning moved from a variable, manual process to a precise digital workflow.",
  "stats": [
   {
    "value": "~95%",
    "label": "Less planning time"
   },
   {
    "value": "1–5%",
    "label": "Fabric utilisation gain"
   },
   {
    "value": "85%",
    "label": "Plan accuracy vs experts"
   }
  ],
  "cards": [
   {
    "title": "Minutes, Not Days",
    "text": "A full day of planning now takes under 10 minutes."
   },
   {
    "title": "Less Waste",
    "text": "Systematic optimisation reduces fabric scraps."
   },
   {
    "title": "Consistent Plans",
    "text": "Expert-level alignment across all shifts."
   },
   {
    "title": "Planners Freed Up",
    "text": "Experts focus on higher-value production decisions."
   }
  ]
 },
 "closing": {
  "question": "How much of your fabric ends up as scrap?",
  "offer": "We can run your recent orders through the engine and compare."
 },
 "metric": "~95%",
 "metricLabel": "Less planning time"
}
---
