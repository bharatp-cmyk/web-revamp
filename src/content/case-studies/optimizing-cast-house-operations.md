---
{
 "title": "Data-Driven Scheduling for Efficient Cast House Operations",
 "tag": "Manufacturing · Production Planning · India",
 "summary": "An aluminium plant's cast house planned remelt, transfer and casting by memory and phone calls, burning fuel while hot metal waited. Tibil built a scheduling engine on live furnace data that plans every batch, and fuel use fell by 3.16 litres a ton.",
 "sector": "manufacturing",
 "industry": "Manufacturing",
 "function": "Operations",
 "service": "Data science",
 "featured": true,
 "date": "2026-10-20",
 "visual": "timeline",
 "cover": "/img/work/cast-house.webp",
 "metric": "3.16 L/ton",
 "metricLabel": "less fuel oil",
 "who": {
  "title": "Four Stations, One Line of Hot Metal",
  "subtitle": "Scrap is recycled and remelted, alloyed in holding furnaces, then cast into rolling ingots across four casting stations.",
  "shape": "ladder",
  "nodes": [
   "Recycle",
   "Remelt",
   "Holding",
   "Casting"
  ],
  "cards": [
   {
    "label": "The Plant",
    "text": "Hindalco, Aditya Birla Group: a large aluminium plant running a continuous remelt, transfer and cast line.",
    "icon": "factory"
   },
   {
    "label": "Shift In-Charges and Operators",
    "text": "Plan and run each batch, and need casting to be ready on time and to grade.",
    "icon": "team"
   },
   {
    "label": "Heads of Department",
    "text": "Need one view of the whole line, and of how much fuel each batch uses.",
    "icon": "analyst"
   }
  ]
 },
 "challenge": {
  "title": "Planning Ran on Memory",
  "subtitle": "If casting was due at 8:00 AM, melting had to start by 3:00 or 4:00. Nothing tied the two together.",
  "story": [
   "Each shift plans from its own experience, with no standard procedure.",
   "The casting team can't see remelt status, so delays cascade silently.",
   "The furnace keeps burning fuel while hot metal waits."
  ],
  "problems": [
   {
    "title": "No Standard Process Planning",
    "text": "There were no standard operating procedures for remelt or recycle, so each shift planned differently.",
    "icon": "assess"
   },
   {
    "title": "Four Stations, No Coordination",
    "text": "Recycle, remelt, holding and casting worked in silos, and key process tags were missing.",
    "icon": "connect"
   },
   {
    "title": "Fuel Above Target",
    "text": "Fuel oil ran at 48 litres a ton against a target of 45, driven by avoidable holding time.",
    "icon": "factory"
   }
  ],
  "objectives": [
   "Tie casting readiness back to melt start times",
   "One shared, standard way to plan every shift",
   "Bring fuel use down to the 45 litres a ton target",
   "Give every station the same live view"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A constraint-based scheduling engine built around this plant's shifts, meal breaks, metallurgical readiness and grade-level parameters.",
  "verb": "Built",
  "visual": "rows",
  "features": [
   {
    "title": "Live Production Tracking",
    "text": "Real-time batch status, stage-by-stage progress and fuel KPIs across every active batch.",
    "icon": "chart"
   },
   {
    "title": "Optimised Plan Generation",
    "text": "Enter grade, mould size and equipment availability, and get a batch-wise schedule for every stage.",
    "icon": "outcome"
   },
   {
    "title": "Plan Analytics",
    "text": "Seven-day batch trends, daily average batch times and past schedules to learn from.",
    "icon": "insight"
   },
   {
    "title": "Daily Email Reports",
    "text": "Performance summaries reach every head of department every 24 hours.",
    "icon": "app"
   }
  ],
  "screen": {
   "title": "Today's casting plan",
   "rows": [
    {
     "label": "Batch 1 · Recycle",
     "value": "03:10–04:40",
     "pct": 100
    },
    {
     "label": "Batch 1 · Melt",
     "value": "04:40–06:55",
     "pct": 82
    },
    {
     "label": "Batch 1 · Transfer",
     "value": "06:55–07:20",
     "pct": 40
    },
    {
     "label": "Batch 1 · Cast",
     "value": "08:00–09:30",
     "pct": 12
    }
   ]
  }
 },
 "how": {
  "title": "From Furnace Data to a Shift-Ready Plan",
  "subtitle": "Live process data and a few inputs from the shift become a schedule for every stage.",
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
    "text": "The shift in-charge enters the production requirement and alloy grade per batch."
   },
   {
    "title": "Schedule",
    "text": "Recycling, melting, transfer and two casting stages are sequenced under every plant constraint."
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
    "Streamlit app with role-based access"
   ]
  }
 },
 "outcomes": {
  "title": "From Memory-Driven to System-Driven",
  "subtitle": "Every shift now plans the same way, from the same data, and the plan can be reviewed and improved.",
  "stats": [
   {
    "value": "3.16 L/ton",
    "label": "less fuel oil: from 48 to the 45 litres a ton target"
   },
   {
    "value": "+198 tons",
    "label": "a month from the same capacity and shifts"
   },
   {
    "value": "1.44 lakh L",
    "label": "of fuel oil saved a year at 4,000 tons a month"
   }
  ],
  "cards": [
   {
    "title": "Target Fuel Use Reached",
    "text": "Fuel oil came down from 48 litres a ton to the 45 litres a ton target.",
    "icon": "factory"
   },
   {
    "title": "More Casting Drops",
    "text": "From 9.56 to 10 casting drops a day, each of 15 tons.",
    "icon": "chart"
   },
   {
    "title": "One Control Tower",
    "text": "Supervisors watch the full remelt, recycle and cast flow on one screen.",
    "icon": "connect"
   },
   {
    "title": "Consistent Shifts",
    "text": "Every shift plans the same way, with a record that can be reviewed.",
    "icon": "rigour"
   }
  ]
 },
 "closing": {
  "question": "Is Your Line Still Planned Shift by Shift?",
  "offer": "We can map one production flow with you and show where the waiting time goes."
 }
}
---
