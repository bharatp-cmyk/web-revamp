---
{
 "title": "Education Data and Analytics Platform for ShikshaLokam",
 "tag": "Public programmes · Education · India",
 "summary": "ShikshaLokam’s app helped teachers, school leaders and officials run school observations, improvement projects and surveys, but it had no data pipelines or reporting. Tibil built real-time and batch pipelines and dashboards on open-source tools, so every partner can see its own programme data in near real time.",
 "sector": "public-programmes",
 "industry": "Education",
 "function": "Operations",
 "service": "Data engineering",
 "featured": true,
 "date": "2026-10-28",
 "visual": "pipeline",
 "cover": "",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "Data captured in schools reaches the people who decide what support schools get.",
  "shape": "ladder",
  "nodes": [
   "Teachers",
   "School leaders",
   "Education officials",
   "Programme partners"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "ShikshaLokam, an education not-for-profit running a mobile app and website for school improvement."
   },
   {
    "label": "End users",
    "text": "Teachers, school leaders and education officials running observations, improvement projects and surveys."
   },
   {
    "label": "Teams using the data",
    "text": "Programme partners and education teams, each seeing only its own data."
   }
  ]
 },
 "challenge": {
  "title": "Rich Activity, No Way to See It",
  "subtitle": "The app captured what was happening in schools, but nothing turned that activity into reports.",
  "story": [
   "Teachers and officials record observations, projects and surveys in the app.",
   "The data piles up with no pipelines to process it.",
   "Partners wait for manual extracts to understand their programmes."
  ],
  "problems": [
   {
    "title": "No Data Pipelines",
    "text": "Event data and large historical loads had no path into reporting."
   },
   {
    "title": "No Self-Service Reporting",
    "text": "Partners could not see their own programme data when they needed it."
   },
   {
    "title": "Many Partners, One Platform",
    "text": "Each partner had to see its own data, and only its own data."
   }
  ],
  "objectives": [
   "Process event data in near real time",
   "Handle large historical loads in batch",
   "Give each partner self-service dashboards",
   "Keep running costs low with open-source tools"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "Two data tracks, one reporting layer, built on open-source technology.",
  "verb": "Built",
  "visual": "app",
  "features": [
   {
    "title": "Real-Time and Batch Pipelines",
    "text": "Streaming for event data, batch processing for large historical loads."
   },
   {
    "title": "Fast, Self-Service Dashboards",
    "text": "Queries return in seconds through dashboards and CSV exports."
   },
   {
    "title": "Role-Based Access",
    "text": "Each partner sees only its own programme data."
   }
  ],
  "screen": {
   "title": "Programme reports",
   "rows": [
    {
     "label": "Observations",
     "value": "Live",
     "pct": 0
    },
    {
     "label": "Projects",
     "value": "Live",
     "pct": 0
    },
    {
     "label": "Surveys",
     "value": "Live",
     "pct": 0
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From an action in the app to a partner’s dashboard.",
  "steps": [
   {
    "title": "Capture",
    "text": "Observations, projects and surveys are recorded in the app."
   },
   {
    "title": "Stream",
    "text": "Event data flows through Kafka and Python in near real time."
   },
   {
    "title": "Batch",
    "text": "PySpark processes large historical loads."
   },
   {
    "title": "Store and Query",
    "text": "Data lands in Azure and S3 storage and is loaded into Apache Druid for fast queries."
   },
   {
    "title": "Report",
    "text": "Apache Superset dashboards and CSV exports, scheduled and monitored by Airflow with quality checks."
   }
  ],
  "panel": {
   "kind": "technology",
   "title": "Technology",
   "items": [
    "Kafka and Python streaming",
    "PySpark batch processing",
    "Azure and S3 storage",
    "Apache Druid",
    "Apache Superset",
    "Apache Airflow"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Partners went from waiting for extracts to seeing their programmes as they run.",
  "stats": [],
  "cards": [
   {
    "title": "Near Real-Time Reporting",
    "text": "Self-service reports on Observations, Projects and Survey programmes."
   },
   {
    "title": "Answers in Seconds",
    "text": "Queries return in seconds, even on large data."
   },
   {
    "title": "Easy to Grow",
    "text": "New programmes are added with little rework."
   },
   {
    "title": "No Licence Costs",
    "text": "The open-source design keeps running costs low."
   }
  ]
 },
 "closing": {
  "question": "Running a programme with data spread across many partners?",
  "offer": "Talk to our team about building reporting your partners can use every day."
 }
}
---
