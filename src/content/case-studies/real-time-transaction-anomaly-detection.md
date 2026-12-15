---
{
 "title": "Real-Time Anomaly Detection Analytics for Banks and Payment Facilitators",
 "tag": "Banking and payments · Risk and compliance",
 "summary": "Banks and PayFacs watched transactions one at a time, so sub-merchants could deteriorate for weeks before any rule fired. Tibil built a hybrid detection engine that profiles every account and sub-merchant and improves with each analyst decision.",
 "sector": "banking-payments",
 "industry": "Payments",
 "function": "Finance",
 "service": "Data science",
 "featured": true,
 "date": "2026-10-28",
 "visual": "graph",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "Risk flows across rails and merchants. The engine gives risk teams one view of all of it.",
  "shape": "hub",
  "nodes": [
   "Core banking",
   "Card networks",
   "ACH",
   "Wire",
   "RTP"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "Banks and payment facilitators carrying liability for accounts and sub-merchants."
   },
   {
    "label": "End users",
    "text": "Account holders and merchants protected from fraud and disruption."
   },
   {
    "label": "Teams using the data",
    "text": "Payment operations, compliance analysts, COOs and integration managers."
   }
  ]
 },
 "challenge": {
  "title": "Risk Drifted Below the Rules",
  "subtitle": "No single transaction crossed a threshold, so slow deterioration stayed invisible until the chargeback report.",
  "story": [
   "A sub-merchant’s authorisation rate dips, week after week.",
   "Its chargeback ratio creeps up, but no single transaction breaks a rule.",
   "By the time a threshold is breached, liability has built up for weeks."
  ],
  "problems": [
   {
    "title": "No Unified View Across Rails",
    "text": "Core banking, cards, ACH, wire and RTP were monitored separately in different formats."
   },
   {
    "title": "Static Rules for Yesterday’s Fraud",
    "text": "Fixed thresholds and generic models missed new patterns specific to this portfolio."
   },
   {
    "title": "Sub-Merchant Decline Caught Late",
    "text": "Transaction rules missed gradual drift in velocity, disputes and authorisation success."
   }
  ],
  "objectives": [
   "One schema for every rail and source",
   "Behavioural baselines per account and sub-merchant",
   "Rules and ML detection running side by side",
   "Learn from every analyst decision"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A five-stage hybrid detection engine built around the institution’s own portfolio, not industry averages.",
  "verb": "Built",
  "visual": "dashboard",
  "features": [
   {
    "title": "Live Portfolio Risk Dashboard",
    "text": "Risk scores, alert volumes and anomaly status for every entity on one screen."
   },
   {
    "title": "Pre-Contextualised Alerts",
    "text": "Alerts arrive with deviations, scores and evidence already assembled."
   },
   {
    "title": "No-Code Compliance Rules",
    "text": "CTR thresholds, SAR triggers and dispute limits adjustable by compliance managers."
   }
  ],
  "screen": {
   "title": "Entity risk",
   "rows": [
    {
     "label": "Sub-merchant 3381",
     "value": "High",
     "pct": 82
    },
    {
     "label": "Account 1190",
     "value": "Watch",
     "pct": 61
    },
    {
     "label": "Sub-merchant 2275",
     "value": "Low",
     "pct": 18
    },
    {
     "label": "Account 4402",
     "value": "Low",
     "pct": 24
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From raw transactions on five rails to an alert an analyst can decide on.",
  "steps": [
   {
    "title": "Ingest",
    "text": "Data from every rail arrives via API, file or CSV and normalises into one schema."
   },
   {
    "title": "Profile",
    "text": "Rolling baselines track velocity, ticket size, authorisation success and disputes per entity."
   },
   {
    "title": "Score",
    "text": "Every entity carries a live 0–100 risk score in alert bands."
   },
   {
    "title": "Detect",
    "text": "Static rules and an unsupervised model trained on this portfolio run together."
   },
   {
    "title": "Learn",
    "text": "Each analyst yes or no returns as a training signal and the model retrains."
   }
  ],
  "panel": {
   "kind": "architecture",
   "title": "Two detection tracks",
   "items": [
    "Rules: CTR limits, SAR triggers",
    "ML: portfolio-specific anomalies",
    "Drift from baseline triggers review",
    "Feedback loop lowers false positives"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Risk operations moved from rule-dependent to intelligence-driven.",
  "stats": [],
  "cards": [
   {
    "title": "Cross-Rail Visibility",
    "text": "Patterns across rails surface from the moment a new source connects."
   },
   {
    "title": "Earlier Action",
    "text": "Gradual drift is caught before chargeback liability builds up."
   },
   {
    "title": "Accuracy That Compounds",
    "text": "False positives fall and SAR backlogs shrink as the model learns."
   },
   {
    "title": "Faster Investigations",
    "text": "Analysts start from evidence, not a search across four systems."
   }
  ]
 },
 "closing": {
  "question": "Would you see a sub-merchant drifting before the chargebacks arrive?",
  "offer": "We can profile a sample of your portfolio and show what the rules are missing."
 },
 "metric": "",
 "metricLabel": ""
}
---
