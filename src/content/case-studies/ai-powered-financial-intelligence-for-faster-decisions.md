---
{
 "title": "Conversational Finance Analytics Platform for Finance Teams",
 "tag": "Banking and payments · Finance",
 "summary": "A finance team ran the business on Excel reports and answered the same questions again and again. Tibil built a conversational analytics platform that turns those reports into governed, explainable answers anyone can ask for.",
 "sector": "banking-payments",
 "industry": "BFSI",
 "function": "Finance",
 "service": "Gen AI",
 "featured": false,
 "date": "2026-10-28",
 "visual": "chat",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "Finance holds the numbers; the business needs answers. The platform connects the two.",
  "shape": "cycle",
  "nodes": [
   "Excel reports",
   "Knowledge base",
   "Business users",
   "Finance experts"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "An organisation whose finance team tracked performance through multiple Excel reports."
   },
   {
    "label": "End users",
    "text": "Business users who need KPI answers without waiting for an expert."
   },
   {
    "label": "Teams using the data",
    "text": "Finance analysts and administrators who govern the knowledge."
   }
  ]
 },
 "challenge": {
  "title": "Every Answer Went Through Finance",
  "subtitle": "KPIs, definitions and calculation logic lived in spreadsheets and in people’s heads.",
  "story": [
   "A business user needs to know why contribution margin moved.",
   "They ask finance, who consolidate Excel files and check the calculation.",
   "The answer arrives days later, and the next person asks the same question."
  ],
  "problems": [
   {
    "title": "Manual Report Preparation",
    "text": "Time went into consolidating files and answering repeat queries."
   },
   {
    "title": "Limited Access to Insight",
    "text": "Business users depended on finance experts to interpret KPIs."
   },
   {
    "title": "Inconsistent KPI Governance",
    "text": "Definitions and terms varied across spreadsheets and people."
   }
  ],
  "objectives": [
   "Turn Excel reports into a governed analytics layer",
   "Let users ask questions in plain language",
   "Standardise KPI definitions",
   "Route uncertain answers to experts"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A retrieval-augmented finance assistant built on governed KPI knowledge, with experts in the loop.",
  "verb": "Built",
  "visual": "chat",
  "features": [
   {
    "title": "Data Hub and Reports",
    "text": "Upload and manage Excel finance reports in one repository."
   },
   {
    "title": "Knowledge Management",
    "text": "KPI definitions, synonyms and examples managed in one place."
   },
   {
    "title": "Conversational Analytics",
    "text": "Plain-language questions with explainable answers drawn from report data."
   }
  ],
  "screen": {
   "title": "Ask finance",
   "rows": [
    {
     "label": "Why did contribution margin fall in Q2?",
     "value": "",
     "pct": 0
    },
    {
     "label": "Answer drawn from Q2 report, with sources",
     "value": "",
     "pct": 0
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From a spreadsheet upload to an answer an expert has stood behind.",
  "steps": [
   {
    "title": "Upload",
    "text": "Excel reports enter the Data Hub and are stored in PostgreSQL."
   },
   {
    "title": "Govern",
    "text": "KPI definitions, abbreviations and synonyms are managed in the knowledge layer."
   },
   {
    "title": "Retrieve",
    "text": "LlamaIndex orchestrates retrieval with FAISS semantic search."
   },
   {
    "title": "Answer",
    "text": "Claude models on AWS Bedrock write contextual answers with sources."
   },
   {
    "title": "Improve",
    "text": "Thumbs up or down and expert review feed corrections back into the knowledge base."
   }
  ],
  "panel": {
   "kind": "technology",
   "title": "Technology",
   "items": [
    "React 18 and FastAPI",
    "PostgreSQL and SQLAlchemy",
    "LlamaIndex and FAISS",
    "Claude on AWS Bedrock"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Reporting moved from spreadsheet-driven to self-service, with finance governing the knowledge.",
  "stats": [],
  "cards": [
   {
    "title": "Centralised Knowledge",
    "text": "KPIs and definitions managed in one place, consistently."
   },
   {
    "title": "Faster Decisions",
    "text": "Business users get answers instantly, with sources."
   },
   {
    "title": "Continuous Learning",
    "text": "Expert corrections make every future answer better."
   },
   {
    "title": "Less Repeat Work",
    "text": "Finance spends time on analysis, not repeat queries."
   }
  ]
 },
 "closing": {
  "question": "How many of your finance team’s questions are repeats?",
  "offer": "We can load one of your reports and show what self-service would look like."
 },
 "metric": "",
 "metricLabel": ""
}
---
