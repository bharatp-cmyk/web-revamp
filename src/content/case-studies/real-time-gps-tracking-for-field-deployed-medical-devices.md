---
{
 "title": "Real-Time GPS Tracking Platform for Field-Deployed Medical Devices",
 "tag": "Manufacturing · MedTech field operations",
 "summary": "A MedTech manufacturer tracked devices in hospitals and clinics through phone calls and manual check-ins. Tibil built a GPS ingestion layer into its device management portal, giving live location, geofence alerts and a full audit trail.",
 "sector": "manufacturing",
 "industry": "MedTech",
 "function": "Supply chain",
 "service": "Application development",
 "featured": false,
 "date": "2026-10-28",
 "visual": "map",
 "who": {
  "title": "Who This Work Serves",
  "subtitle": "A device leaves the factory for a hospital. The platform keeps it accountable wherever it goes.",
  "shape": "hub",
  "nodes": [
   "Hospital",
   "Clinic",
   "Surgical centre",
   "Warehouse",
   "Field team"
  ],
  "cards": [
   {
    "label": "The client",
    "text": "A MedTech manufacturer of tissue repair, regeneration and replacement solutions."
   },
   {
    "label": "End users",
    "text": "Healthcare facilities using the devices, and their patients."
   },
   {
    "label": "Teams using the data",
    "text": "Field operations managers, compliance officers and service teams."
   }
  ]
 },
 "challenge": {
  "title": "No One Knew Where Devices Were",
  "subtitle": "A device in the field carries regulatory accountability, but its location was known only by asking.",
  "story": [
   "A device ships to a hospital.",
   "It moves between facilities with no record.",
   "An audit asks where it has been, and the answer is pieced together by hand."
  ],
  "problems": [
   {
    "title": "No Live Location",
    "text": "Devices sent no location back; teams relied on manual check-ins."
   },
   {
    "title": "No Boundary Monitoring",
    "text": "Unauthorised moves between facilities went unnoticed."
   },
   {
    "title": "No Audit Trail",
    "text": "Compliance reports were built from fragmented field records."
   }
  ],
  "objectives": [
   "Live location for every device",
   "Alerts when a device leaves its approved zone",
   "A complete, queryable movement history",
   "No changes to device firmware"
  ]
 },
 "built": {
  "title": "What Tibil Built",
  "subtitle": "A GPS ingestion layer in the existing device management portal, with no firmware changes and no SDK dependency.",
  "verb": "Built",
  "visual": "map",
  "features": [
   {
    "title": "Real-Time Location",
    "text": "Live positions for every device: active, offline and last known."
   },
   {
    "title": "Geofencing Alerts",
    "text": "Alerts the moment a device exits its approved zone."
   },
   {
    "title": "Audit Trail",
    "text": "Every location event logged and reportable on demand."
   }
  ],
  "screen": {
   "title": "Fleet map",
   "rows": [
    {
     "label": "Device 0142",
     "value": "In zone",
     "pct": 0
    },
    {
     "label": "Device 0219",
     "value": "Moving",
     "pct": 0
    },
    {
     "label": "Device 0087",
     "value": "Boundary alert",
     "pct": 0
    },
    {
     "label": "Device 0301",
     "value": "Offline",
     "pct": 0
    }
   ]
  }
 },
 "how": {
  "title": "How It Works",
  "subtitle": "From a tracker on a device to a compliance report.",
  "steps": [
   {
    "title": "Attach",
    "text": "IP67-rated GPS trackers (6–36 months battery) attach to field devices."
   },
   {
    "title": "Transmit",
    "text": "Location, timestamp and status send continuously over cellular SIM."
   },
   {
    "title": "Ingest",
    "text": "Signals arrive through MQTT IoT Core; any MQTT tracker connects without custom work."
   },
   {
    "title": "Monitor",
    "text": "Positions, paths and geofences update in real time."
   },
   {
    "title": "Report",
    "text": "Every event is logged, timestamped and queryable for audits."
   }
  ],
  "panel": {
   "kind": "architecture",
   "title": "Ingestion layer",
   "items": [
    "Industrial GPS trackers",
    "Cellular transmission",
    "MQTT IoT Core",
    "Dashboards, alerts and audit trail"
   ]
  }
 },
 "outcomes": {
  "title": "What Changed",
  "subtitle": "Device management moved from manually reported to continuously visible.",
  "stats": [
   {
    "value": "100%",
    "label": "Fleet visibility"
   }
  ],
  "cards": [
   {
    "title": "Every Device on the Map",
    "text": "Location blind spots removed across the fleet."
   },
   {
    "title": "Real-Time Breach Alerts",
    "text": "Teams act on the event, not on a later discovery."
   },
   {
    "title": "Audit-Ready Records",
    "text": "Movement history is complete and on demand."
   },
   {
    "title": "No Firmware Changes",
    "text": "Existing device infrastructure stayed as it was."
   }
  ]
 },
 "closing": {
  "question": "Could you show an auditor where every device has been?",
  "offer": "We can review your fleet and show what live tracking would add."
 },
 "metric": "100%",
 "metricLabel": "Fleet visibility"
}
---
