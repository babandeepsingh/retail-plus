# Clarifications

Decisions that are yours to make. Each has a recommendation, and the specs are drafted as if it were accepted. If you choose differently, the listed specs change.

## Needed before planning

| ID | Question | Recommendation | Affects |
|---|---|---|---|
| C-01 | Where does the software run? | An app that works offline on the shop's PC and syncs to the cloud. This keeps Retail Daddy's main strength while making phone, backup and branches easier later. The alternatives are a browser-only product (cheaper, weaker offline) or Windows-only (closest copy, harder to extend). | 003, 015, 017, 018 |
| C-02 | Which shop type comes first? | Grocery and general store. It exercises speed, barcodes, loose items and credit. Garments would move variants up; pharmacy would move batch and expiry into R1. | 002, 003, 007 |
| C-03 | Is this for sale to other shops, or for your own? If for sale, how is it priced? | For sale, on a monthly or yearly subscription with a free trial. If it is for your own shop, drop most of 020. | 020 |
| C-04 | Is the R1 scope right? | Accept the [roadmap](roadmap.md) as written. | All |

## Needed before the feature concerned

| ID | Question | Recommendation | Affects |
|---|---|---|---|
| C-05 | Can several PCs bill in one shop in R1? | One billing PC in R1, several in R2 | 003, 017 |
| C-06 | Which languages? | English in R1. Text is kept translatable, with Hindi and one regional language in R2. | All screens |
| C-07 | Are e-invoice and e-way bill needed? | R2, unless pilot customers are above the turnover limit | 006 |
| C-08 | Is selling below zero stock allowed? | Allowed with a warning by default. The owner can block it. | 003, 007 |
| C-09 | How is stock valued? | Weighted average cost | 007, 012, 014 |
| C-10 | Which WhatsApp and SMS providers? | Opening WhatsApp with a ready message in R1, an official provider in R2 | 016 |
| C-11 | Is confirmed UPI payment needed? | Show an exact-amount QR and let the cashier confirm in R1. Automatic confirmation through a payment gateway in R2. | 004 |
| C-12 | What is the product name? | Choose an original name and check trademarks before launch | 020 |

## Needs a tax professional

A chartered accountant should confirm these before R1 ships. They come from general knowledge and were not checked against official sources for this draft.

- Current GST slabs. Rates were restructured in September 2025, so older examples such as 12% and 28% on Retail Daddy's site should not be used as defaults.
- HSN digits required on invoices, by turnover
- Turnover limit for e-invoicing, and value limits for e-way bills
- Invoice numbering rules, including length and the yearly reset
- Rules for composition dealers, who issue a bill of supply
- How long records must be kept

## Decision log

| Date | ID | Decision |
|---|---|---|
| 2026-12-31 | Scope | No AI features for now (owner's instruction) |
