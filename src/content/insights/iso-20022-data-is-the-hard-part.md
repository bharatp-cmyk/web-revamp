---
title: "ISO 20022 Is Live. The Hard Part Now Is the Data Inside the Messages."
category: "Payments"
author: "Tibil team"
date: 2026-12-01
summary: "Cross-border payments moved to ISO 20022 in November 2025, but most messages still carry free-text addresses. What the structured address deadline means for banks, payment firms and their corporate clients."
readMinutes: 5
image: "/img/insights/iso.svg"
takeaways:
  - "The MT/ISO 20022 coexistence period for cross-border payments ended on 22 November 2025."
  - "Swift has postponed the removal of unstructured postal addresses, but the change is still coming."
  - "Address data sits with clients and channels, so fixing it is a data project, not a message-format project."
---

On 22 November 2025, the coexistence period between the old MT messages and ISO 20022 ended for cross-border payment instructions on Swift. By Swift's account, the community reached about 97% adoption around that weekend. On paper, the migration is done.

In practice, the format was the easy part. The real value of ISO 20022 is rich, structured data: names, addresses, purposes and references in defined fields that machines can read. That data is only as good as what goes into the fields.

## The address problem

The clearest example is postal addresses. ISO 20022 can carry an address as structured fields (street, building number, postcode, town, country), as a "hybrid" with at least town and country structured, or as free-text lines. Swift says structured data supports more straight-through processing, more effective compliance screening and more transparency across the payment chain.

Swift's own data shows how far there is to go. In April 2026, 61.2% of payments carried unstructured debtor addresses and 62.9% unstructured creditor addresses.

The removal of fully unstructured addresses was planned for 14 November 2026. In August 2026, Swift accepted an industry request to extend that migration and said it would consult banks, central banks, market infrastructures and corporates on the new timing. Other parts of Standards Release 2026 were split out and are now confirmed for 12 June 2027. Separately, Swift has kept November 2027 as the end of life for remaining MT messages.

## Why a delay is not a reprieve

The extension changes the date, not the direction. When the new deadline arrives, payments with free-text-only addresses can be rejected or delayed along the chain. And the root cause is upstream of the bank's payment engine:

- **Addresses are captured by channels and clients.** Online banking forms, corporate ERP files and onboarding systems decide what arrives.
- **Corporates may need to change their own systems.** Firms that still send older formats will need to produce structured or hybrid addresses.
- **The same customer often appears with several address versions** across products and systems, with no single owner of the "right" one.

That makes this a data quality and data ownership problem, closer to a master data project than a messaging upgrade.

## What to do now

- **Measure first.** Find what share of your outgoing payments carry structured, hybrid and free-text addresses, by channel and by client segment.
- **Fix at the source.** Change capture forms and file specifications so new data arrives structured, then clean the existing records.
- **Use automation carefully.** Address parsing models can split free text into fields at scale, but low-confidence results should be reviewed, and the corrected data written back to the system of record.
- **Talk to corporate clients early.** Their file formats and ERP changes usually take longer than the bank's.

## The takeaway

ISO 20022 gave payments a richer language. Using it well depends on data that is owned, structured and kept up to date across every system that touches a payment. The extra time is best spent fixing that data, not waiting for the next deadline.

## Sources

- [ISO 20022 in bytes for payments: the journey continues (Swift)](https://www.swift.com/insights/news/iso-20022-bytes-payments-journey-continues)
- [Swift accepts community request to extend structured address migration for ISO 20022 payment messages (Swift)](https://www.swift.com/insights/news/swift-accepts-community-request-extend-structured-address-migration-iso-20022-payment-messages)
- [ISO 20022 milestone: November 2026, unstructured addresses to be removed (Swift)](https://www.swift.com/insights/news/iso-20022-milestone-november-2026-unstructured-addresses-be-removed)
- [Swift Standards Release 2026: two timelines, two challenges (Forvis Mazars)](https://www.forvismazars.com/lu/en/insights/our-publications2/articles/swift-standards-release-2026)
