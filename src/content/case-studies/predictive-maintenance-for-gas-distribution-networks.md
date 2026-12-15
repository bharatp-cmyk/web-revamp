---
{
 "title": "Predictive Maintenance Analytics for Gas Distribution Networks",
 "tag": "Oil and gas · Asset maintenance",
 "summary": "A piped natural gas distributor needed to know which valves and pumps were heading for failure before they broke. Tibil built an AI health monitoring system that classifies every valve cycle and flags sudden changes in real time.",
 "sector": "other",
 "industry": "Oil and gas",
 "function": "Operations",
 "service": "Data science",
 "featured": true,
 "date": "2026-10-28",
 "visual": "gauge",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "The network keeps gas flowing to homes and industry. The system serves the people who keep that network healthy.",
  "shape": "cycle",
  "nodes": [
   "Valve and pump sensors",
   "Health models",
   "Maintenance engineers",
   "Operations managers",
   "Safety leads"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "A leading piped natural gas distributor operating across multiple sectors."
   },
   {
    "label": "End users",
    "text": "Homes, businesses and industry that depend on uninterrupted gas supply."
   },
   {
    "label": "Teams using the data",
    "text": "Maintenance engineers, operations managers and safety leads."
   }
  ]
 },
 "challenge": {
  "title": "Failures Arrived Without Warning",
  "subtitle": "A valve degrades slowly across many open-close cycles, then breaks. Until then, nothing told the team which one was next.",
  "story": [
   "A valve actuator starts to drift as its hydraulic pressure signature shifts, cycle by cycle.",
   "Maintenance runs on the calendar, so the degrading valve waits while healthy ones are serviced.",
   "The valve fails, gas flow is interrupted and non-productive time builds up."
  ],
  "problems": [
   {
    "title": "No Line Between Healthy and Degrading",
    "text": "Healthy and declining actuators ran side by side with no sensor-based way to tell them apart."
   },
   {
    "title": "Abrupt Changes Went Unseen",
    "text": "Sudden shifts between consecutive valve cycles carried no flag until they became a breakdown."
   },
   {
    "title": "Maintenance on Time, Not Condition",
    "text": "Without a health score per asset, teams serviced what didn’t need it and missed what did."
   }
  ],
  "objectives": [
   "Classify valve health from pressure and flow data on every cycle",
   "Detect sudden behaviour changes between cycles in real time",
   "Give every valve and pump a live health score",
   "Alert maintenance teams early enough to act"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "Two machine learning models, one for slow degradation and one for sudden anomalies, behind a single health monitoring interface.",
  "verb": "Built",
  "visual": "dashboard",
  "features": [
   {
    "title": "Valve Health Classification",
    "text": "A supervised model trained on labelled sensor data classifies each actuator as healthy or degrading."
   },
   {
    "title": "Abrupt Change Detection",
    "text": "An unsupervised model compares consecutive cycles and flags deviations as they happen."
   },
   {
    "title": "Asset Health Dashboard",
    "text": "Live health scores per valve and pump, ranked by condition rather than calendar."
   }
  ],
  "screen": {
   "title": "Asset health",
   "rows": [
    {
     "label": "Valve V-112",
     "value": "Healthy",
     "pct": 92
    },
    {
     "label": "Valve V-087",
     "value": "Degrading",
     "pct": 58
    },
    {
     "label": "Pump P-04",
     "value": "Watch",
     "pct": 71
    },
    {
     "label": "Valve V-140",
     "value": "Healthy",
     "pct": 88
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From a valve opening to an alert on an engineer’s screen.",
  "steps": [
   {
    "title": "Capture",
    "text": "Hydraulic pressure and flow sensors record every valve open and close event."
   },
   {
    "title": "Classify",
    "text": "The supervised model labels each actuator healthy or degrading from its signature."
   },
   {
    "title": "Compare",
    "text": "The unsupervised model checks each cycle against the previous ones for abrupt change."
   },
   {
    "title": "Score",
    "text": "Every valve and pump gets a live health score on the dashboard."
   },
   {
    "title": "Alert",
    "text": "Automated alerts fire when scores drop or anomalies appear, so teams act first."
   }
  ],
  "panel": {
   "kind": "architecture",
   "title": "Two models, full coverage",
   "items": [
    "Supervised ML: gradual degradation",
    "Unsupervised ML: sudden anomalies",
    "Automatic, instant classification",
    "No manual review per cycle"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Field operations moved from responding to breakdowns to acting on early signals.",
  "stats": [],
  "cards": [
   {
    "title": "Downtime Reduced",
    "text": "Failures are predicted in advance and replaced by scheduled interventions."
   },
   {
    "title": "Leaks Prevented",
    "text": "Degradation and abrupt shifts are caught before they reach failure thresholds."
   },
   {
    "title": "Productivity Up",
    "text": "Non-productive time falls as effort follows condition signals, not fixed intervals."
   },
   {
    "title": "Every Cycle Counts",
    "text": "Each valve operation now produces a health data point the team can use."
   }
  ]
 },
 "closing": {
  "question": "Is your maintenance still running on the calendar?",
  "offer": "We can look at your sensor data and show where early signals already exist."
 },
 "metric": "",
 "metricLabel": ""
}
---
