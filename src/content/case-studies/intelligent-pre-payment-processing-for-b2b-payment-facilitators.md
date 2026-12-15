---
{
 "title": "Pre-Payment Processing Platform for B2B Payment Facilitators",
 "tag": "Banking and payments · Payment operations · USA",
 "summary": "Payment requests arrived in 20+ formats, and every missing field or new gateway meant manual work or an engineering rewrite. Tibil built a four-stage processing engine that captures, validates, enriches and posts payments, and learns from each failure.",
 "sector": "banking-payments",
 "industry": "Payments",
 "function": "Operations",
 "service": "Data engineering",
 "featured": false,
 "date": "2026-10-28",
 "visual": "pipeline",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "Buyers send payments every way imaginable. The engine turns them into clean records for every gateway.",
  "shape": "hub",
  "nodes": [
   "Email",
   "PDF",
   "CSV / EDI",
   "API",
   "Portal"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "A B2B payment facilitator processing payments across multiple gateways."
   },
   {
    "label": "End users",
    "text": "Buyers and merchants whose payments need to post first time."
   },
   {
    "label": "Teams using the data",
    "text": "Payment operations teams, COOs and integration managers."
   }
  ]
 },
 "challenge": {
  "title": "Every Format Broke the Pipeline",
  "subtitle": "A single merchant could send the same payment 20+ ways, and each gateway connection was hardcoded.",
  "story": [
   "A payment arrives as a PDF with a field missing.",
   "Operations pull merchant and buyer details from the CRM and reformat it by hand.",
   "A new gateway is requested, and it becomes a core engineering rewrite."
  ],
  "problems": [
   {
    "title": "Requests in Every Format",
    "text": "No unified capture layer, so each new format or merchant needed a manual decision."
   },
   {
    "title": "Validation Failures Stalled Payments",
    "text": "Missing or malformed fields stopped transactions with no feedback loop to enrichment."
   },
   {
    "title": "No Unified Gateway Control",
    "text": "JPMC, WorldPay and Moneris each needed different payloads, with hardcoded mapping."
   }
  ],
  "objectives": [
   "Capture any channel and format into one record",
   "Validate in parallel and never drop failures silently",
   "Resolve missing data automatically",
   "Add a gateway with one connector"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A processing layer that learns: formats resolved repeatedly join a permanent registry, so they never need handling twice.",
  "verb": "Built",
  "visual": "flow",
  "features": [
   {
    "title": "Intelligent Capture",
    "text": "API calls, portal entries, CSV and EDI files, PDFs and email links become one structured record."
   },
   {
    "title": "Parallel Validation",
    "text": "Four pipelines check payment fields, invoice balance, metadata and event constraints at once."
   },
   {
    "title": "Enrichment Loop",
    "text": "Missing merchant, buyer and gateway data resolves via CRM, ERP and reference lookups."
   }
  ],
  "screen": {
   "title": "Today’s payments",
   "rows": [
    {
     "label": "Captured",
     "value": "1,204 · sample",
     "pct": 0
    },
    {
     "label": "Validated",
     "value": "1,180 · sample",
     "pct": 0
    },
    {
     "label": "Enriched",
     "value": "1,176 · sample",
     "pct": 0
    },
    {
     "label": "Posted",
     "value": "1,171 · sample",
     "pct": 0
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "Capture, validate, enrich, execute, and learn from every exception.",
  "steps": [
   {
    "title": "Capture",
    "text": "Every request, whatever the channel, enters one parsing layer."
   },
   {
    "title": "Identify",
    "text": "Known formats match a registry instantly; unknown ones go to an identification agent."
   },
   {
    "title": "Validate",
    "text": "Four validation pipelines run in parallel; failures are tagged and routed for review."
   },
   {
    "title": "Enrich",
    "text": "A Drools rules engine fills gaps from CRM, ERP and reference databases."
   },
   {
    "title": "Execute",
    "text": "A factory-pattern connector posts to JPMC, Moneris, WorldPay, Elavon, Versapay and others."
   }
  ],
  "panel": {
   "kind": "technology",
   "title": "Technology",
   "items": [
    "AI field extraction",
    "Drools rules engine",
    "Factory-pattern gateway connectors",
    "Self-promoting format registry"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Processing moved from format-dependent and manual to pipeline-driven and self-improving.",
  "stats": [],
  "cards": [
   {
    "title": "No More Firefighting",
    "text": "Failures surface in real time, categorised by stage, before the customer calls."
   },
   {
    "title": "Failures Drop Each Week",
    "text": "Recurring patterns are identified and rule fixes deployed without an engineering cycle."
   },
   {
    "title": "Gateways in Days",
    "text": "A new gateway is one connector, with no change to core logic."
   },
   {
    "title": "Formats Handled Once",
    "text": "A resolved format joins the registry and never needs manual handling again."
   }
  ]
 },
 "closing": {
  "question": "How many of your payments need a human before they post?",
  "offer": "We can review your failure patterns and show what can resolve on its own."
 },
 "metric": "",
 "metricLabel": ""
}
---
