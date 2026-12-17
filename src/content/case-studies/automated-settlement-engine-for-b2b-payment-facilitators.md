---
{
 "title": "Automated Settlement Engine for B2B Payment Facilitators",
 "tag": "Banking and Payments · Settlement and Reconciliation · USA",
 "summary": "A B2B payment facilitator saw one merchant as two whenever it used two processors, and ran daily reconciliation on spreadsheets. Tibil built a straight-through settlement engine with one merchant identity and full payment-to-settlement traceability.",
 "sector": "banking-payments",
 "industry": "Payments",
 "function": "Operations",
 "service": "Data engineering",
 "featured": true,
 "date": "2026-10-28",
 "visual": "pipeline",
 "cover": "/img/work/settlement.webp",
 "metric": "",
 "metricLabel": "",
 "who": {
  "title": "Money That Moves Through Many Processors",
  "subtitle": "Payments flow from buyers through several processors to sub-merchants. Every step has to be traceable.",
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
    "label": "The Payment Facilitator",
    "text": "Manages sub-merchants across several acquirers and carries the risk when money can't be traced.",
    "icon": "bank"
   },
   {
    "label": "Sub-Merchants",
    "text": "Need to be funded accurately and on time, whichever processor they use.",
    "icon": "retail"
   },
   {
    "label": "Operations and Finance",
    "text": "Settlement teams, finance managers and operations heads who reconcile every day and close every month.",
    "icon": "analyst"
   }
  ]
 },
 "challenge": {
  "title": "One Merchant, Many Records",
  "subtitle": "A merchant on two processors existed as two entities, and every untraceable payment became an IT request.",
  "story": [
   "A merchant joins a second processor and gets a second ID in a separate table.",
   "Daily PayFac and ACH runs are stitched together across spreadsheets by hand.",
   "One error cascades silently, and month-end closes on estimates."
  ],
  "problems": [
   {
    "title": "Merchants Split Across Processors",
    "text": "The same merchant on Worldpay and Airwallex had different IDs, separate tables and no connection.",
    "icon": "connect"
   },
   {
    "title": "Daily Work Built on Spreadsheets",
    "text": "Reconciliation relied on manual reformatting and offline calculations, with no automated checks.",
    "icon": "chart"
   },
   {
    "title": "A Blind Month-End",
    "text": "Tracing transactions to settlements, and fee transfers to the FBO account, was manual.",
    "icon": "assess"
   }
  ],
  "objectives": [
   "One master merchant ID across all processors",
   "Automatic routing, adjustment and aggregation",
   "Daily and monthly reconciliation without manual input",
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
    "text": "New processors attach to the existing merchant record. The same merchant never exists twice.",
    "icon": "connect"
   },
   {
    "title": "Merchant-Level Roll-Up",
    "text": "Volumes, settlements and funding from every processor add up at the merchant level automatically.",
    "icon": "chart"
   },
   {
    "title": "Funding and ACH Execution",
    "text": "Processor-specific funding instructions generate on every run and submit via ACH or API.",
    "icon": "pipes"
   },
   {
    "title": "Reconciliation and Reporting",
    "text": "Daily and monthly reconciliation run on their own, with audit-ready reports.",
    "icon": "rigour"
   }
  ],
  "screen": {
   "title": "Merchant M-2041",
   "rows": [
    {
     "label": "Worldpay",
     "value": "Settled",
     "pct": 100
    },
    {
     "label": "Airwallex",
     "value": "Settled",
     "pct": 100
    },
    {
     "label": "Elavon",
     "value": "Funding",
     "pct": 64
    },
    {
     "label": "FBO transfer",
     "value": "Traced",
     "pct": 100
    }
   ]
  }
 },
 "how": {
  "title": "How a Payment Is Settled",
  "subtitle": "From payment request to a reconciled, traceable settlement.",
  "steps": [
   {
    "title": "Onboard",
    "text": "One master merchant ID is created, with any number of processors attached beneath it."
   },
   {
    "title": "Route",
    "text": "A scheduler sends each payment request to the correct processor."
   },
   {
    "title": "Process",
    "text": "Referral, parsing, adjustments and aggregation run in the pipeline across four settlement types."
   },
   {
    "title": "Fund",
    "text": "Funding instructions generate per processor and submit via ACH or API."
   },
   {
    "title": "Reconcile",
    "text": "Daily and monthly reconciliation run without manual input; every FBO movement is traceable."
   }
  ],
  "panel": {
   "kind": "architecture",
   "title": "Processor-Agnostic From Day One",
   "items": [
    "Master Merchant ID",
    "Worldpay, Airwallex, Elavon and more",
    "Settlement types NS, GN, CD, CB",
    "ACH and API funding",
    "End-to-end drill-back"
   ]
  }
 },
 "outcomes": {
  "title": "Settlement That Closes on Facts",
  "subtitle": "Settlement moved from spreadsheet-assembled to pipeline-driven and fully traceable.",
  "stats": [],
  "cards": [
   {
    "title": "Single Merchant View",
    "text": "A merchant on Worldpay, Airwallex and Elavon appears as one entity, with all activity under one ID.",
    "icon": "connect"
   },
   {
    "title": "Full Traceability",
    "text": "Every payment links to its settlement record and downstream ACH entry.",
    "icon": "rigour"
   },
   {
    "title": "Month-End Closed, Not Estimated",
    "text": "Monthly reconciliation is automated and fee transfers to the FBO account are traceable.",
    "icon": "chart"
   },
   {
    "title": "Exceptions Without IT",
    "text": "Operations resolve exceptions themselves instead of raising database changes.",
    "icon": "outcome"
   }
  ]
 },
 "closing": {
  "question": "Does Your Month-End Still Close on Estimates?",
  "offer": "We can trace one of your payments end to end and show where the gaps are."
 }
}
---
