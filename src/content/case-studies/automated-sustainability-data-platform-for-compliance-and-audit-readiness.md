---
{
 "title": "ESG Data Platform for Sustainability Reporting Teams",
 "tag": "Manufacturing · Sustainability reporting · India",
 "summary": "ESG data sat in SAP, Enablon, Excel and energy meters, and BRSR reports were assembled by hand once a year. Tibil built a Databricks data platform that automates KPI generation and traces every figure to its source.",
 "sector": "manufacturing",
 "industry": "Manufacturing",
 "function": "Operations",
 "service": "Data engineering",
 "featured": false,
 "date": "2026-10-28",
 "visual": "pipeline",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "Regulators and investors need numbers they can trust. The platform serves everyone who produces and checks them.",
  "shape": "cycle",
  "nodes": [
   "SAP",
   "Enablon",
   "Energy meters",
   "Sustainability team",
   "Auditors"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "A manufacturer reporting under India’s Business Responsibility and Sustainability Reporting (BRSR) rules."
   },
   {
    "label": "End users",
    "text": "Regulators, investors and auditors relying on its disclosures."
   },
   {
    "label": "Teams using the data",
    "text": "Sustainability teams, leadership and internal controllers."
   }
  ]
 },
 "challenge": {
  "title": "Reporting Was a Yearly Scramble",
  "subtitle": "Without lineage, no reported figure could show where it came from.",
  "story": [
   "Year-end arrives and the BRSR report is due.",
   "Teams collect figures from SAP, Enablon, spreadsheets and meters by hand.",
   "Auditors ask how a number was calculated, and the trail is hard to rebuild."
  ],
  "problems": [
   {
    "title": "Fragmented Data",
    "text": "ESG data lived in disconnected systems."
   },
   {
    "title": "Manual BRSR Collation",
    "text": "Collation for regulatory reporting was slow and error-prone."
   },
   {
    "title": "No Governance",
    "text": "No system-generated lineage made figures hard to verify."
   }
  ],
  "objectives": [
   "One data model across all ESG sources",
   "Automate BRSR KPI generation",
   "Trace every figure to its source",
   "Give leadership real-time visibility"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A Databricks platform on a medallion architecture, with conversational AI on top.",
  "verb": "Built",
  "visual": "dashboard",
  "features": [
   {
    "title": "BRSR Report Builder",
    "text": "Mandatory sustainability reports generated with one click."
   },
   {
    "title": "KPI Lineage and Audit Map",
    "text": "Every metric traced back to its original source."
   },
   {
    "title": "Conversational ESG Intelligence",
    "text": "Plain-language questions with data-backed answers."
   }
  ],
  "screen": {
   "title": "ESG control tower",
   "rows": [
    {
     "label": "Energy",
     "value": "Live",
     "pct": 0
    },
    {
     "label": "Waste",
     "value": "Live",
     "pct": 0
    },
    {
     "label": "Social",
     "value": "Live",
     "pct": 0
    },
    {
     "label": "BRSR report",
     "value": "Ready",
     "pct": 0
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From raw meter readings to an audit-ready disclosure.",
  "steps": [
   {
    "title": "Ingest",
    "text": "Databricks Auto Loader brings in data from SAP, Enablon, Excel and meters."
   },
   {
    "title": "Refine",
    "text": "Bronze, silver and gold layers turn raw data into analytics-ready metrics."
   },
   {
    "title": "Check",
    "text": "Great Expectations validates data quality automatically."
   },
   {
    "title": "Govern",
    "text": "Unity Catalog controls access and records end-to-end lineage."
   },
   {
    "title": "Report",
    "text": "Dashboards, the BRSR builder and a conversational assistant serve the results."
   }
  ],
  "panel": {
   "kind": "technology",
   "title": "Technology",
   "items": [
    "Databricks and Apache Spark",
    "Medallion architecture",
    "Unity Catalog",
    "Great Expectations"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Sustainability reporting moved from a yearly burden to a continuous, trusted asset.",
  "stats": [
   {
    "value": "100%",
    "label": "Audit readiness"
   }
  ],
  "cards": [
   {
    "title": "Audit Ready",
    "text": "Every BRSR KPI is backed by automated lineage."
   },
   {
    "title": "Manual Error Removed",
    "text": "Automated pipelines replace spreadsheet collation."
   },
   {
    "title": "Real-Time Decisions",
    "text": "Leadership tracks sustainability goals daily."
   },
   {
    "title": "One Source of Truth",
    "text": "All ESG data in one governed model."
   }
  ]
 },
 "closing": {
  "question": "Could you trace every figure in your sustainability report back to its source?",
  "offer": "We can map your ESG data sources and show the path to automation."
 },
 "metric": "100%",
 "metricLabel": "Audit readiness"
}
---
