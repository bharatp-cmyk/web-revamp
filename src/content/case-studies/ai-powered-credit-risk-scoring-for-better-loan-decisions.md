---
{
 "title": "Credit Risk Scoring Analytics for Lending Teams",
 "tag": "Banking and payments · Lending",
 "summary": "A lender spent money processing applications that underwriting would reject. Tibil built a regression-based credit risk scorecard that tells contractors and lending teams, before submission, how likely an applicant is to qualify.",
 "sector": "banking-payments",
 "industry": "BFSI",
 "function": "Finance",
 "service": "Data science",
 "featured": false,
 "date": "2026-10-28",
 "visual": "gauge",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "A household asks for a loan through a contractor. The scorecard helps everyone know early whether it will qualify.",
  "shape": "ladder",
  "nodes": [
   "Applicant",
   "Contractor",
   "Lending team",
   "Underwriting"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "A lender offering unsecured loans through contractors and sales teams."
   },
   {
    "label": "End users",
    "text": "Households applying for loans who get faster, clearer answers."
   },
   {
    "label": "Teams using the data",
    "text": "Lending teams, contractors and risk analysts."
   }
  ]
 },
 "challenge": {
  "title": "Rejections Cost Money",
  "subtitle": "Applications that failed underwriting still needed manual handling and communication.",
  "story": [
   "A contractor submits a household’s loan application.",
   "It moves through formal underwriting at full cost.",
   "It is rejected, and the effort and the customer’s time are lost."
  ],
  "problems": [
   {
    "title": "High Cost of Rejections",
    "text": "Failed applications needed manual handling, raising processing cost."
   },
   {
    "title": "Little Early Risk Visibility",
    "text": "No way to identify high-risk applicants early in the journey."
   },
   {
    "title": "Untargeted Outreach",
    "text": "Contractors couldn’t tell which households were likely to be approved."
   }
  ],
  "objectives": [
   "Pre-screen applicants before underwriting",
   "Reduce processing of likely rejections",
   "Give contractors simple risk bands",
   "Keep the model transparent and stable"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A predictive scorecard built from more than 600 variables and 300,000+ customer records, turned into simple bands.",
  "verb": "Built",
  "visual": "dashboard",
  "features": [
   {
    "title": "Applicant Risk Scoring",
    "text": "A credit risk score from credit history, repayment behaviour and financial attributes."
   },
   {
    "title": "Eligibility Bands",
    "text": "Applicants classed as Moderate, Good or Very Good likelihood to qualify."
   },
   {
    "title": "Risk Factor Analytics",
    "text": "Visibility into the factors driving each applicant’s risk."
   }
  ],
  "screen": {
   "title": "Applicant bands",
   "rows": [
    {
     "label": "Very Good",
     "value": "Likely to qualify",
     "pct": 85
    },
    {
     "label": "Good",
     "value": "Review",
     "pct": 64
    },
    {
     "label": "Moderate",
     "value": "Higher risk",
     "pct": 38
    },
    {
     "label": "Not banded",
     "value": "Insufficient data",
     "pct": 10
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From hundreds of variables to a band a contractor can use.",
  "steps": [
   {
    "title": "Assemble",
    "text": "Demographic, credit bureau and repayment data are cleansed and sampled."
   },
   {
    "title": "Engineer",
    "text": "A modelling dataset of more than 300,000 customer records is built."
   },
   {
    "title": "Select",
    "text": "Systematic selection narrows 600+ variables to a small, highly predictive set."
   },
   {
    "title": "Validate",
    "text": "The model is tested on independent development and validation samples."
   },
   {
    "title": "Band",
    "text": "Scores convert into simple risk bands for contractors and lending teams."
   }
  ],
  "panel": {
   "kind": "technology",
   "title": "Method",
   "items": [
    "Multiple regression",
    "Variable selection",
    "Development and validation samples",
    "Interpretable scorecard"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Pre-screening moved from manual judgement to a transparent, data-driven framework.",
  "stats": [
   {
    "value": "~78%",
    "label": "Approval rate, Very Good band"
   },
   {
    "value": "~90%",
    "label": "Prediction confidence"
   },
   {
    "value": "45%",
    "label": "KS statistic"
   }
  ],
  "cards": [
   {
    "title": "Better Targeting",
    "text": "Contractors focus on households most likely to qualify."
   },
   {
    "title": "Lower Processing Effort",
    "text": "Fewer likely rejections enter formal underwriting."
   },
   {
    "title": "Stable Performance",
    "text": "The same KS score across training and validation data."
   },
   {
    "title": "Easy to Use",
    "text": "Simple bands that business teams can apply without a model."
   }
  ]
 },
 "closing": {
  "question": "How many of your applications are rejected after you’ve paid to process them?",
  "offer": "We can test a scorecard on your historical data before you change anything."
 },
 "metric": "~78%",
 "metricLabel": "Approval rate, Very Good band"
}
---
