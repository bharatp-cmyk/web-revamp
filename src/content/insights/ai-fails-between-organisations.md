---
title: "Most AI Doesn't Fail Inside Organisations. It Fails Between Them."
category: "AI"
author: "Tibil team"
date: 2026-12-09
summary: "The data a decision needs rarely belongs to one owner. Why the hardest part of enterprise AI is the space between systems, and what it takes to connect it."
readMinutes: 6
image: "/img/insights/between.svg"
takeaways:
  - "The data behind most decisions sits with several owners, not one."
  - "Models trained inside one system can't see risk that moves between systems."
  - "Connecting across owners needs one identity, open standards and consent built in."
---

A risk analyst at a payment facilitator wants to clear a payment. Simple enough, until you look at what that decision actually needs: data from the processors, from the card networks and from the banks. Three kinds of organisation, each with its own systems, formats and rules. None of them owns the full picture.

This is the pattern we see again and again. **Decisions are made by people, and the data they need sits in systems no single owner controls.** Most conversations about AI start with the model. In our experience, the model is rarely where things go wrong.

## The gap between systems

Inside one organisation, data problems are usually solvable: you can clean a table, fix a pipeline, agree a definition. Between organisations, the problems change shape.

Take a merchant that accepts payments through two processors. In one settlement system we worked on, that merchant existed twice: two IDs, two tables, no connection. Every time a payment couldn't be traced to its settlement, someone raised a ticket for a manual database change. The data was all there. It just didn't know it belonged to the same merchant.

Or take fraud. Transaction rules watch one event at a time. But a sub-merchant can drift for weeks, with authorisation rates slipping and chargebacks creeping up, without any single transaction breaking a rule. The signal only appears when you look across rails and across time: core banking, cards, ACH, wire and real-time payments together.

> The fraud that moves between systems is invisible to any one of them.

## What connecting across owners takes

Three things have made the difference in our work.

**One identity, decided early.** In the settlement engine, a single master merchant ID is created at onboarding, and every processor attaches beneath it. A new processor never creates a new merchant. That one decision removed a whole class of manual work.

**Open standards over custom integrations.** When every new source needs bespoke code, the system stops growing. Normalising every rail into one schema, or accepting any tracker that speaks MQTT, means new sources connect in days instead of becoming projects.

**Consent and control built in, not bolted on.** When data crosses organisational lines, people need to trust where it goes. In one contract intelligence platform, the whole system runs inside the client's own environment, with role-based access and audit logging, so the data never leaves their control.

## Then the AI

Once the data is connected, the models get better almost by default. A detection model trained on one institution's own transaction history learns what normal looks like for that portfolio, not the industry average. Every analyst decision becomes a training signal, and false positives fall over time.

But none of that works if the model can only see one owner's data. The interesting AI problems, the ones that change how a bank clears payments or how a plant decides which line to fix, sit in the space between systems.

That's where we spend most of our time. We call it convergence, by design.
