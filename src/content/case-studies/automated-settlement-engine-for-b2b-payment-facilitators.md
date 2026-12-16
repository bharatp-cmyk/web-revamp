---
{
 "title": "Automated Settlement Platform for B2B Payment Facilitators",
 "tag": "Banking and payments · Settlement and reconciliation · USA",
 "summary": "A B2B payment facilitator ran daily reconciliation on spreadsheets and saw one merchant as two whenever it used two processors. Tibil built a straight-through settlement engine with one merchant identity and full payment-to-settlement traceability.",
 "sector": "banking-payments",
 "industry": "Payments",
 "function": "Operations",
 "service": "Data engineering",
 "featured": true,
 "date": "2026-10-28",
 "visual": "pipeline",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "Money moves from buyers through processors to sub-merchants. The engine keeps every step traceable.",
  "shape": "hub",
  "nodes": [
   "Worldpay",
   "Airwallex",
   "Elavon",
   "ACH",
   "FBO account"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "A B2B PayFac managing sub-merchants across multiple acquirers."
   },
   {
    "label": "End users",
    "text": "Sub-merchants who need to be funded accurately and on time."
   },
   {
    "label": "Teams using the data",
    "text": "Settlement teams, finance managers and operations heads."
   }
  ]
 },
 "challenge": {
  "title": "One Merchant, Many Records",
  "subtitle": "A merchant on two processors existed as two entities, and every untraceable payment became an IT ticket.",
  "story": [
   "A merchant joins a second processor and gets a second ID in a separate table.",
   "Daily PayFac and ACH runs are stitched together across spreadsheets by hand.",
   "One error cascades silently, and month-end closes on estimates."
  ],
  "problems": [
   {
    "title": "Merchants Split Across Processors",
    "text": "The same merchant on Worldpay and Airwallex had different IDs with no connection."
   },
   {
    "title": "Spreadsheet Operations",
    "text": "Daily reconciliation relied on manual reformatting and offline calculations with no checks."
   },
   {
    "title": "Blind Month-End",
    "text": "Tracing transactions to settlements and fee transfers to the FBO account was manual."
   }
  ],
  "objectives": [
   "One master merchant ID across all processors",
   "Automatic routing, adjustment and aggregation",
   "Automated daily and monthly reconciliation",
   "Drill back from any payment to its settlement"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A settlement engine built around one merchant identity, running from payment request to reconciled amount without manual steps.",
  "verb": "Built",
  "visual": "flow",
  "features": [
   {
    "title": "Unified Merchant Onboarding",
    "text": "New processors attach to the existing merchant record; the same merchant never exists twice."
   },
   {
    "title": "Funding and ACH Execution",
    "text": "Processor-specific funding instructions generate automatically and submit via ACH or API."
   },
   {
    "title": "Reconciliation and Reporting",
    "text": "Daily and monthly reconciliation run automatically, with audit-ready reports."
   }
  ],
  "screen": {
   "title": "Merchant M-2041",
   "rows": [
    {
     "label": "Worldpay",
     "value": "Settled",
     "pct": 0
    },
    {
     "label": "Airwallex",
     "value": "Settled",
     "pct": 0
    },
    {
     "label": "Elavon",
     "value": "Funding",
     "pct": 0
    },
    {
     "label": "FBO transfer",
     "value": "Traced",
     "pct": 0
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From payment request to a reconciled, traceable settlement.",
  "steps": [
   {
    "title": "Onboard",
    "text": "One master merchant ID is created, with any number of processors attached beneath it."
   },
   {
    "title": "Route",
    "text": "A scheduler sends each payment request to the correct processor automatically."
   },
   {
    "title": "Process",
    "text": "Referral, parsing, adjustments and aggregation run in-pipeline across four settlement types."
   },
   {
    "title": "Fund",
    "text": "Funding instructions generate per processor and submit via ACH or API."
   },
   {
    "title": "Reconcile",
    "text": "Daily and monthly reconciliation run on their own, with every FBO movement traceable."
   }
  ],
  "panel": {
   "kind": "architecture",
   "title": "Processor-agnostic from day one",
   "items": [
    "Master Merchant ID",
    "Settlement types NS, GN, CD, CB",
    "ACH and API funding",
    "End-to-end drill-back"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Settlement moved from spreadsheet-assembled to pipeline-driven and fully traceable.",
  "stats": [],
  "cards": [
   {
    "title": "Single Merchant View",
    "text": "All processor activity rolls up under one ID, without manual stitching."
   },
   {
    "title": "Full Traceability",
    "text": "Every payment links to its settlement record and downstream ACH entry."
   },
   {
    "title": "Month-End Closed on Facts",
    "text": "Monthly reconciliation is automated and fee transfers are traceable."
   },
   {
    "title": "Exceptions Without IT",
    "text": "Operations resolve exceptions themselves instead of raising database changes."
   }
  ]
 },
 "closing": {
  "question": "Does your month-end still close on estimates?",
  "offer": "We can trace one of your payments end to end and show where the gaps are."
 },
 "metric": "",
 "metricLabel": "",
 "cover": "/img/work/settlement.webp"
}
---
