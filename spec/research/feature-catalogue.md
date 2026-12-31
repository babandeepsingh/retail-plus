# Retail Daddy feature catalogue

What the public website says the product does, checked on 2026-12-31. We have not used the software, so these are **claims, not verified behaviour**. A demo would settle the unknowns at the end.

The row-by-row list is in [feature-matrix.csv](feature-matrix.csv). It contains all 649 pricing rows and the named features from the tutorial page, each mapped to the spec that owns its topic. Pricing rows are mapped by group, so a mapping shows where a feature belongs. It does not promise that every row has its own requirement.

## Product shape

- **Main product:** a Windows desktop program (VB.NET with SQL Server) that works offline. It needs Windows 10 or 11 Pro and 8 to 16 GB of RAM.
- **Phone app:** pairs with the desktop by QR code, for reports and billing.
- **Multi-branch edition:** three linked applications for the owner, outlets and warehouse.
- **Target shops:** grocery, supermarket, garments, footwear, pharmacy, electronics, gifts, stationery and general retail.

## Features by module

| Module | What it covers | Sources | Our spec |
|---|---|---|---|
| Company and access | Several companies, logo, currency, logins, roles, per-feature permissions, activity log, device approval | V, M, P | 001 |
| Products | Categories, subcategories, brands, units, attributes, variants, several barcodes per item, HSN, images, spreadsheet-style editing, bulk import | V, M, P | 002 |
| Counter billing | Keyboard panel and picture-based touch panel, barcode and name search, hold and recall, estimates and quotations, retail and wholesale rates, combo packs, service bills, several salespeople per bill | V, M, P | 003 |
| Payments | Cash, card, UPI, bank, cheque, credit, split payment, exact-amount UPI QR, till opening and closing | F, M, P | 004 |
| Returns | Full, partial and no-bill returns, exchange, credit note, damaged goods, return approval | M, P | 005 |
| Tax and documents | GST and non-GST bills, inclusive and exclusive tax, CGST/SGST/IGST, composition, A4, A5 and thermal formats, GSTR-1 and 3B reports, e-way bill | V, F, M, P | 006 |
| Inventory | Live stock, adjustments, damage, batches, expiry (7, 30 and 90 days), serial/IMEI, racks, low stock, valuation, stock audit | V, F, M, P | 007 |
| Purchasing | Purchase order, goods receipt, bill, return, debit and credit notes, supplier payments and ledgers, freight | V, M, P | 008 |
| Customers | Credit (udhaar), limits, 10/30/60-day terms, statements, loyalty points, loyalty cards, visit history | V, M, P | 009 |
| Offers | Buy X get Y, quantity tiers, bill-value discounts, rack offers, gift vouchers, customer prices, free gifts | V, F, P | 010 |
| Labels and hardware | Label design and printing, shelf, garment and jewellery tags, thermal printers, scanners, weighing scales, cash drawer | V, F, P | 011 |
| Accounts | Cash book, day book, income and expense, bank accounts, cheque printing, trial balance, balance sheet, profit and loss | V, F | 012 |
| Staff | Attendance, shifts, leave, holidays, advances, salary slips, commission | V, F, M | 013 |
| Reports | Sales, stock, purchase, profit, tax, outstanding, fast and slow items, Excel and PDF export | V, F, M, P | 014 |
| Multi-branch | Branches, outlets, counters, warehouse, stock requests, transfers with receipt check, branch comparison, internal tickets | V, M | 015 |
| Messaging | Bills, reminders, offers and greetings by WhatsApp and SMS | V, F, P | 016 |
| Data safety | Offline use (not matched: we are online only), automatic backup to Google Drive, restore, deleted-record review, migration and Excel import | V, F, M, H | 017 |
| Mobile | QR pairing, live reports, phone billing with camera scan, printing on the shop PC | F, V, P | 018 |
| Online | Product and stock sync to a web store, online orders into billing, product catalogue maker | V, F, P | 019 |
| Commercial | Plans, online payment, referral discount, tutorials, downloads, support tickets | S, H, M | 020 |
| Small utilities | Task alarms, contact directory, personal contacts | V | 001 |

Sources: **P** [pricing](https://retaildaddy.in/pricing), **V** [tutorial features](https://retaildaddy.in/retail-daddy-billing-software-videos), **F** [product page](https://retaildaddy.in/retail-daddy-billing-software), **M** [multi-branch](https://retaildaddy.in/multi-branch-billing-software), **H** [home page](https://retaildaddy.in), **S** other site pages such as [subscribe](https://retaildaddy.in/subscribe).

## Excluded: AI and AR

| Their feature | What we provide instead |
|---|---|
| AI purchase entry (reads a photo of the supplier bill) | Fast manual entry, barcode entry and spreadsheet import (008) |
| AI-placed purchase orders | Reorder list from minimum stock levels, ordered by a person (008) |
| AI product descriptions and SEO | Hand-written descriptions (019) |
| In-app assistant | Help pages and support tickets (020) |
| "Predictive" dead stock | A plain rule: no sale in the last N days (014) |
| AR try-on | Nothing |

## Excluded: other products from the same company

Gym software, hotel room management, ID card printing, standalone barcode software, website and app building, and hardware sales are separate products.

## Not clear from the website

- What "Gorilla Technology" does
- Whether e-invoicing (IRN) is supported. The home page FAQ is asked about it but answers only about GST bills.
- Whether the e-way bill connection submits directly to the government portal
- How two PCs behave when the network between them fails
- How conflicts are resolved when phone, desktop and online store sell the last item together
- Whether multi-branch is a separate purchase, and its price
- Whether the Android app is still listed: the Google Play link published on their site returned "Not found" from our location
