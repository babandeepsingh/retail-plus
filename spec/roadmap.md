# Scope and roadmap

Releases are ordered so that one real shop can use the product as early as possible.

| Release | Outcome | Features |
|---|---|---|
| **R1: Run one shop** | A single shop bills with GST, takes payment, buys stock, tracks credit and closes the day, with or without internet | Core of 001 to 009, 011, 014 and 017, plus basic expenses (012) and manual WhatsApp sharing (016) |
| **R2: Grow the shop** | Offers, loyalty, batch and expiry, messaging, accounts, commission, phone app and paid plans | 010, 018, 020, commission in 013, catalogue PDF in 019, and most of what remains in the R1 features |
| **R3: Many shops and online** | Branches, warehouse, payroll and online store | 015, 019, payroll in 013, and remaining items |

Release tags on individual requirements are the final word on what ships when.

## R1 is ready when

One pilot shop runs only on Retail Plus for 14 consecutive trading days, with:

- cash, UPI and credit totals matching the till every day
- system stock matching a physical count of 50 random items, after recorded adjustments
- its accountant accepting the GST report

## Out of scope

- Every AI feature, and AR try-on. They can be proposed later as new specs.
- Separate products: gym, hotel, ID cards, hardware sales, and website or app building
- Restaurant workflows such as tables and kitchen tickets
- Full statutory payroll filing (PF, ESI, TDS)
- Filing GST returns directly with the government. We provide data for filing.

## Main dependencies

- 002 and 001 come before everything else.
- 003 needs 002, 004 and 006. Stock moves through 007 from the first sale.
- 017 shapes the architecture, so it is planned together with 003 even though its screens are small.
- 015 relies on every record already having a location (constitution, principle 8).
