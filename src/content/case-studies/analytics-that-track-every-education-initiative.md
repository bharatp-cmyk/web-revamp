---
{
 "title": "Analytics That Track Every Education Initiative, from the Nation to the School",
 "tag": "Public Programmes · Education · India",
 "summary": "A national learning platform produced billions of interactions, but no level of the system could see what was working. Tibil built the data lake and analytics behind it, now used by more than a dozen state governments.",
 "sector": "public-programmes",
 "industry": "Education",
 "function": "Operations",
 "service": "Data engineering",
 "featured": true,
 "date": "2026-11-20",
 "visual": "graph",
 "cover": "/img/work/education.webp",
 "metric": "12+",
 "metricLabel": "state governments",
 "who": {
  "title": "Every Level Needs a Different View",
  "subtitle": "The same learning data matters to a national body, a state, a district and a school. Each needs its own view of it.",
  "shape": "ladder",
  "nodes": [
   "National",
   "State",
   "District",
   "School"
  ],
  "cards": [
   {
    "label": "National Education Bodies",
    "text": "Need a comparable, trusted view across states, so national initiatives improve on evidence.",
    "icon": "public"
   },
   {
    "label": "State Education Departments",
    "text": "Need school-level detail on attendance, infrastructure and assessment to place new programmes.",
    "icon": "analyst"
   },
   {
    "label": "Trainers and Administrators",
    "text": "Need to see how teacher training is going, to support the teachers and regions falling behind.",
    "icon": "team"
   }
  ]
 },
 "challenge": {
  "title": "The Data Couldn't Give Anyone a Clear View",
  "subtitle": "Billions of interactions arrived from the app, across many systems and owners. The data was hard to manage and harder to trust.",
  "story": [
   "One learner touches users, roles, schools, programmes, courses and content.",
   "Every interaction is captured in fine detail, adding up to billions of events.",
   "Raw telemetry has to be cleaned before anyone can read it."
  ],
  "problems": [
   {
    "title": "Huge, Granular Volume",
    "text": "Every interaction in the app had to be captured at a very fine level.",
    "icon": "pipes"
   },
   {
    "title": "Confidential by Default",
    "text": "Data about students and teachers had to stay protected at every stage.",
    "icon": "rigour"
   },
   {
    "title": "Many Owners",
    "text": "Organisations, partners, creators, assessors and administrators each produced and needed data differently.",
    "icon": "connect"
   }
  ],
  "objectives": [
   "One reliable source, read at every level",
   "Attendance, infrastructure, assessment and teacher training in one place",
   "Insight that state and national teams can act on",
   "A setup every state can run on its own infrastructure"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "One data lake for content, user, transaction and telemetry data, turned into the views each level needs.",
  "verb": "Built",
  "visual": "rows",
  "features": [
   {
    "title": "A Data Lake for Every Source",
    "text": "App telemetry, transactions, third-party logs and platform records, kept together and ready to analyse.",
    "icon": "pipes"
   },
   {
    "title": "Pipelines That Clean and Aggregate",
    "text": "Kafka and PySpark pipelines validate, process and schedule data automatically.",
    "icon": "rigour"
   },
   {
    "title": "Insight Built Around Learners",
    "text": "Measures of engagement and retention, explored in Druid and Superset dashboards.",
    "icon": "chart"
   }
  ],
  "screen": {
   "title": "Learning insights · State view",
   "rows": [
    {
     "label": "Attendance",
     "value": "82%",
     "pct": 82
    },
    {
     "label": "Teacher training",
     "value": "66%",
     "pct": 66
    },
    {
     "label": "Assessment",
     "value": "72%",
     "pct": 72
    },
    {
     "label": "Schools reporting",
     "value": "Live",
     "pct": 90
    }
   ]
  }
 },
 "how": {
  "title": "Ready for Every State to Use",
  "subtitle": "Each state brings its own data and infrastructure, so the solution works the same way everywhere.",
  "steps": [
   {
    "title": "Connect",
    "text": "States send data by API, on the schedule that suits each source."
   },
   {
    "title": "Validate",
    "text": "Every load is checked, with errors logged for follow-up."
   },
   {
    "title": "Process",
    "text": "Data is cleaned and aggregated into meaningful measures."
   },
   {
    "title": "Protect",
    "text": "Role-based access shows each user only what they need."
   },
   {
    "title": "Drill Down",
    "text": "Maps and charts go from state to district to school."
   }
  ],
  "panel": {
   "kind": "architecture",
   "title": "Built to Be Handed Over",
   "items": [
    "Cloud agnostic",
    "One-command containerised deployment",
    "Open to any source by API",
    "Kafka · PySpark · Druid · Superset"
   ]
  }
 },
 "outcomes": {
  "title": "Every Level Now Has Its View",
  "subtitle": "Reliable analytics on how people learn now support national, state and district planning across India.",
  "stats": [
   {
    "value": "12+",
    "label": "state governments, plus NCERT"
   },
   {
    "value": "1 billion+",
    "label": "content plays analysed"
   },
   {
    "value": "100 million",
    "label": "content sessions captured"
   },
   {
    "value": "3+ years",
    "label": "of learning data"
   }
  ],
  "cards": [
   {
    "title": "School Data, State to School",
    "text": "National school data (UDISE+) with drill-downs that help states plan actions and programmes.",
    "icon": "public"
   },
   {
    "title": "Teacher Training Insight",
    "text": "Progress on the national teacher training programme (NISHTHA), so trainers can act.",
    "icon": "team"
   },
   {
    "title": "Learning Outcomes by District",
    "text": "National Achievement Survey results at district level, for targeted programmes.",
    "icon": "chart"
   },
   {
    "title": "Built for Handover",
    "text": "Each state can run it on its own cloud with a single command.",
    "icon": "handover"
   }
  ]
 },
 "closing": {
  "question": "Need Every Level of Your Programme to See What's Working?",
  "offer": "We'll build the data foundation that gives each of your teams the view it needs."
 }
}
---
