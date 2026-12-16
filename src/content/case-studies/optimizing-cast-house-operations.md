---
{
 "title": "Scheduling Analytics for Cast House Operations",
 "tag": "Manufacturing · Production planning · India",
 "summary": "An aluminium plant’s cast house planned remelt, transfer and casting by memory and phone calls, burning fuel while hot metal waited. Tibil built a constraint-based scheduling engine on live furnace data that plans every batch to the minute.",
 "sector": "manufacturing",
 "industry": "Manufacturing",
 "function": "Operations",
 "service": "Data science",
 "featured": true,
 "date": "2026-10-28",
 "visual": "timeline",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "Four stations hand hot metal to each other. The engine serves every person in that chain.",
  "shape": "ladder",
  "nodes": [
   "Recycle",
   "Remelt",
   "Holding",
   "Casting"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "Hindalco, Aditya Birla Group: a large aluminium plant running a continuous remelt, transfer and cast line."
   },
   {
    "label": "End users",
    "text": "Rolling mills that depend on ingots cast on time and to grade."
   },
   {
    "label": "Teams using the data",
    "text": "Operators, shift in-charges, heads of department and plant administrators."
   }
  ]
 },
 "challenge": {
  "title": "Four Stations, No Shared Plan",
  "subtitle": "Casting at 8:00 meant melting from 3:00 or 4:00, but nothing tied casting readiness back to melt start times.",
  "story": [
   "The casting team sets a time; the remelt furnace has to start hours earlier.",
   "Each shift plans from experience and verbal coordination, with no view of remelt status.",
   "Casting prep overruns, metal is held too long and the furnace keeps burning fuel."
  ],
  "problems": [
   {
    "title": "No Standard Planning",
    "text": "No SOPs existed for remelt or recycle, so every shift planned differently."
   },
   {
    "title": "Stations Worked in Silos",
    "text": "Recycle, remelt, holding and casting had no shared visibility; delays cascaded silently."
   },
   {
    "title": "Fuel Above Target",
    "text": "Fuel oil ran at 48 L/ton against a 45 L/ton target, driven by avoidable holding time."
   }
  ],
  "objectives": [
   "Tie casting readiness back to melt start times",
   "Plan every batch within shift, break and metallurgical constraints",
   "Give all four stations one live view",
   "Bring fuel oil consumption down to target"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A scheduling engine built around this plant’s shifts, meal breaks, grades and moulds, fed by live furnace data.",
  "verb": "Built",
  "visual": "app",
  "features": [
   {
    "title": "Optimized Plan Generation",
    "text": "Enter grade, mould and equipment availability; get start and end times for every stage of every batch."
   },
   {
    "title": "Live Production Tracking",
    "text": "Batch status, stage progress and fuel KPIs across all active batches."
   },
   {
    "title": "Daily Reports",
    "text": "Automated performance summaries to every head of department each day."
   }
  ],
  "screen": {
   "title": "Batch plan · today",
   "rows": [
    {
     "label": "Batch 14 · Remelt",
     "value": "03:10 – 06:40",
     "pct": 0
    },
    {
     "label": "Batch 14 · Transfer",
     "value": "06:40 – 07:20",
     "pct": 0
    },
    {
     "label": "Batch 14 · Casting-1",
     "value": "08:00 – 09:30",
     "pct": 0
    },
    {
     "label": "Batch 15 · Remelt",
     "value": "05:30 – 09:00",
     "pct": 0
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From furnace sensor to a shift-ready schedule.",
  "steps": [
   {
    "title": "Connect",
    "text": "Live PLC data from the recycle and remelt furnaces crosses the OT–IT boundary via Kepware OPC UA."
   },
   {
    "title": "Store",
    "text": "Process data lands in Azure PostgreSQL and refreshes every minute."
   },
   {
    "title": "Input",
    "text": "The shift in-charge enters production requirement and alloy grade per batch."
   },
   {
    "title": "Schedule",
    "text": "A greedy heuristic sequences recycling, melting, transfer and two casting stages under all plant constraints."
   },
   {
    "title": "Track",
    "text": "Operators follow the plan live; analytics and daily emails close the loop."
   }
  ],
  "panel": {
   "kind": "technology",
   "title": "Technology",
   "items": [
    "Kepware OPC UA",
    "Azure PostgreSQL",
    "Flow-shop scheduling model",
    "Streamlit interface with role-based access"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Shift operations moved from memory-driven to system-driven, with the same plant and shifts.",
  "stats": [
   {
    "value": "−3.16 L/ton",
    "label": "Fuel oil consumption"
   },
   {
    "value": "+198 t",
    "label": "Monthly throughput gain"
   },
   {
    "value": "1.44 lakh L",
    "label": "Fuel saved per year"
   },
   {
    "value": "100%",
    "label": "Process visibility"
   }
  ],
  "cards": [
   {
    "title": "Fuel Target Met",
    "text": "From 48 L/ton to the 45 L/ton target: about 12,000 litres less fuel each month at 4,000 tons."
   },
   {
    "title": "More Casting",
    "text": "From 9.56 to 10 casting drops a day, each 15 tons, from the same capacity."
   },
   {
    "title": "One Control Tower",
    "text": "Verbal coordination across four stations replaced by one shared view."
   },
   {
    "title": "Plans You Can Improve",
    "text": "Seven-day trends and schedule history make every shift comparable."
   }
  ]
 },
 "closing": {
  "question": "Is your production line planned by experience alone?",
  "offer": "We can map your constraints and show what a data-driven schedule would change."
 },
 "metric": "−3.16 L/ton",
 "metricLabel": "Fuel oil consumption",
 "cover": "/img/work/cast-house.webp"
}
---
