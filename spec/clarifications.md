# Clarifications

## Decided

| ID | Question | Decision (2026-12-31) |
|---|---|---|
| Scope | AI features | None for now |
| C-01 | Where does it run? | In the browser, online only. Next.js and Postgres. |
| C-02 | First shop type | Grocery and general store |
| C-03 | Business model | Free and open source under AGPL-3.0. Paid customisation on request by email. |
| C-04 | R1 scope | Accepted |
| C-05 | Several PCs in one shop | Yes, from R1. Online-only makes this possible without extra work for the user. |
| C-12 | Product name | Retail Plus for now |
| C-13 | Hosting model | One public demo. Each customer gets a separate deployment, address and database. |
| C-17 | Accounts in R1 | None. One fixed owner login, plus an optional read-only login, kept in deployment settings. Staff accounts and roles move to R2. |
| C-14 | Demo access | Sign-in required, no public sign-up. Visitors cannot add or change data. |

## Still open

Work proceeds on the recommendation unless you say otherwise.

| ID | Question | Recommendation | Needed by |
|---|---|---|---|
| C-06 | Languages | English first, with text kept translatable | R2 |
| C-07 | E-invoice and e-way bill | R2, unless a pilot shop needs them by law | R2 |
| C-08 | Selling below zero stock | Allowed with a warning. The owner can block it. | R1 plan |
| C-09 | Stock valuation | Weighted average cost | R1 plan |
| C-10 | WhatsApp and SMS providers | Open WhatsApp with a ready message in R1, choose a provider in R2 | R2 |
| C-11 | UPI confirmation | Cashier confirms in R1, payment gateway in R2 | R2 |
| C-15 | Customisation email address | Hidden until provided | Any time |
| C-16 | Outside code contributions | Ask contributors to sign an agreement if you ever want to sell a private version, because AGPL then needs every author's consent | First outside contribution |

## Needs a tax professional

A chartered accountant should confirm these before R1 ships. They come from general knowledge and were not checked against official sources for this draft.

- Current GST slabs. Rates were restructured in September 2025, so older examples such as 12% and 28% on Retail Daddy's site should not be used as defaults.
- HSN digits required on invoices, by turnover
- Turnover limit for e-invoicing, and value limits for e-way bills
- Invoice numbering rules, including length and the yearly reset
- Rules for composition dealers, who issue a bill of supply
- How long records must be kept
