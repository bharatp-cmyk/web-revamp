---
title: "ISO 20022 Is Live. The Hard Part Now Is the Data Inside the Messages."
category: "Payments"
author: "Tibil team"
date: 2026-12-01
summary: "Cross-border payments moved to ISO 20022 in November 2025, but most messages still carry free-text addresses. What the structured address deadline means for banks, payment firms and their corporate clients."
readMinutes: 3
image: "/img/insights/iso.svg"
takeaways:
  - "The MT/ISO 20022 coexistence period for cross-border payments ended on 22 November 2025."
  - "Swift has postponed the removal of unstructured postal addresses, but the change is still coming."
  - "Address data sits with clients and channels, so fixing it is a data project, not a message-format project."
---

Cross-border payments now run on ISO 20022. The format was the easy part; the value depends on the data inside the messages.

## What Is Happening

- **The migration is done on paper.** On 22 November 2025, the coexistence period between MT messages and ISO 20022 ended for cross-border payment instructions on Swift, with about 97% adoption by Swift's account.
- **Most addresses are still free text.** In April 2026, 61.2% of payments carried unstructured debtor addresses and 62.9% unstructured creditor addresses.
- **The address deadline has moved, not gone.** The removal of fully unstructured addresses was planned for 14 November 2026. In August 2026 Swift agreed to extend it and to consult the industry on new timing.
- **Other dates stand.** Other parts of Standards Release 2026 are confirmed for 12 June 2027, and November 2027 remains the end of life for remaining MT messages.

## How to Respond

- **Measure first.** Find the share of outgoing payments with structured, hybrid and free-text addresses, by channel and client segment.
- **Fix at the source.** Change capture forms and file specifications so new data arrives structured, then clean existing records.
- **Use automation carefully.** Address parsing models can split free text into fields at scale; review low-confidence results and write corrections back to the system of record.
- **Talk to corporate clients early.** Their file formats and ERP changes usually take longer than the bank's.

## Why It Matters

- **Free-text addresses will fail.** When the deadline arrives, payments with free-text-only addresses can be rejected or delayed along the chain.
- **Structured data pays off.** Swift says it supports more straight-through processing, more effective compliance screening and more transparency.
- **The cause sits upstream.** Channels, client ERP files and onboarding systems decide what arrives, and the same customer often has several address versions with no single owner.
- **It is a data project.** That makes this closer to a master data project than a messaging upgrade, and the extra time is best spent fixing the data.

## Sources

- [ISO 20022 in bytes for payments: the journey continues (Swift)](https://www.swift.com/insights/news/iso-20022-bytes-payments-journey-continues)
- [Swift accepts community request to extend structured address migration for ISO 20022 payment messages (Swift)](https://www.swift.com/insights/news/swift-accepts-community-request-extend-structured-address-migration-iso-20022-payment-messages)
- [ISO 20022 milestone: November 2026, unstructured addresses to be removed (Swift)](https://www.swift.com/insights/news/iso-20022-milestone-november-2026-unstructured-addresses-be-removed)
- [Swift Standards Release 2026: two timelines, two challenges (Forvis Mazars)](https://www.forvismazars.com/lu/en/insights/our-publications2/articles/swift-standards-release-2026)
