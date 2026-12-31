# Retail Plus: specification

Retail billing, stock and accounts software for Indian shops. The feature baseline is [Retail Daddy](https://retaildaddy.in), studied from its public website on 2026-12-31. Retail Plus is free software under [AGPL-3.0](../LICENSE).

**Status:** main decisions made. The [release 1 plan](releases/r1/plan.md) is waiting for approval. No code exists yet.

## Start here

1. [research/pricing.md](research/pricing.md): what Retail Daddy charges, and what the small print adds
2. [research/feature-catalogue.md](research/feature-catalogue.md): everything the product offers, by module
3. [clarifications.md](clarifications.md): decisions made and still open
4. [roadmap.md](roadmap.md): what gets built first, and what is out of scope
5. [releases/r1/plan.md](releases/r1/plan.md) and [data-model.md](releases/r1/data-model.md): how release 1 will be built

## How we work

The process follows [Microsoft's spec-driven development article](https://developer.microsoft.com/blog/spec-driven-development-ai-native-engineering/). The article defines the phases but no file layout. The story, requirement and success-criteria format is adapted from GitHub Spec Kit, which the article recommends.

| Phase | Output | Status |
|---|---|---|
| 1. Constitution | [constitution.md](constitution.md) | Draft |
| 2. Specify | [features/](features/) (one `spec.md` per feature) | Draft |
| 3. Clarify | [clarifications.md](clarifications.md) | Main questions answered |
| 4. Plan | [releases/r1/](releases/r1/plan.md) | **Waiting for approval** |
| 5. Tasks | `releases/r1/tasks.md` | Not started |
| 6. Implement | Code and tests | Not started |
| 7. Validate | Results checked against each spec | Not started |

A feature moves to Plan only when its open questions are answered and you have approved its spec.

## Conventions

- Requirement IDs look like `POS-04`. They are never reused or renumbered.
- Every requirement carries a release tag: `[R1]`, `[R2]`, `[R3]` or `[Withdrawn]`. See the [roadmap](roadmap.md).
- Specs say what the product does and why. Technology choices belong in the release plan.
- If behaviour changes, change the spec first, then the code.

## Features

| # | Feature | Prefix |
|---|---|---|
| 001 | [Business setup and access](features/001-business-setup-and-access/spec.md) | SET |
| 002 | [Product catalogue](features/002-product-catalogue/spec.md) | CAT |
| 003 | [Counter billing (POS)](features/003-pos-billing/spec.md) | POS |
| 004 | [Payments and till](features/004-payments-and-till/spec.md) | PAY |
| 005 | [Returns and exchange](features/005-returns-and-exchange/spec.md) | RET |
| 006 | [GST and invoice documents](features/006-gst-and-invoices/spec.md) | TAX |
| 007 | [Inventory](features/007-inventory/spec.md) | INV |
| 008 | [Purchasing and suppliers](features/008-purchasing-and-suppliers/spec.md) | PUR |
| 009 | [Customers, credit and loyalty](features/009-customers-credit-loyalty/spec.md) | CUS |
| 010 | [Offers and discounts](features/010-offers-and-discounts/spec.md) | OFR |
| 011 | [Barcode labels and hardware](features/011-labels-and-hardware/spec.md) | LBL |
| 012 | [Accounts, banking and expenses](features/012-accounts-and-expenses/spec.md) | ACC |
| 013 | [Staff, commission and payroll](features/013-staff-and-payroll/spec.md) | HRM |
| 014 | [Reports and dashboards](features/014-reports-and-dashboards/spec.md) | RPT |
| 015 | [Multi-branch and warehouse](features/015-multi-branch/spec.md) | BRN |
| 016 | [WhatsApp and SMS](features/016-messaging/spec.md) | MSG |
| 017 | [Data safety and import](features/017-data-safety-and-import/spec.md) | SYN |
| 018 | [Mobile use](features/018-mobile-app/spec.md) | MOB |
| 019 | [Online store and digital catalogue](features/019-online-store/spec.md) | WEB |
| 020 | [Open source, demo and customisation](features/020-open-source-and-customisation/spec.md) | OSS |
