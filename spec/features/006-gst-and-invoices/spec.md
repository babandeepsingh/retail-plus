# 006 GST and invoice documents

**Status:** Draft | **Prefix:** TAX | **Depends on:** 001, 002 | **Open question:** C-07

Tax rules must be confirmed by a chartered accountant. See [clarifications](../../clarifications.md#needs-a-tax-professional).

## User stories

### Story 1: Correct tax without thinking (P1)
1. **Given** a shop in Kerala selling to a customer in Kerala at 18%, **When** I bill, **Then** tax splits into 9% CGST and 9% SGST.
2. **Given** a business customer whose place of supply is another state, **When** I bill, **Then** IGST applies.
3. **Given** a ₹118 tax-inclusive item at 18%, **When** I bill, **Then** the taxable value is ₹100 and tax is ₹18.

### Story 2: Rates that change (P1)
1. **Given** a new rate effective from the 1st, **When** I bill before and after that date, **Then** each bill uses its own date's rate. Old bills reprint unchanged.

### Story 3: Give the accountant what they need (P1)
1. **Given** a finished month, **When** I export the GST report, **Then** its totals match the bills and credit notes for that month.

## Requirements

- **TAX-01** [R1] Define tax rates with effective dates and a default rate.
- **TAX-02** [R1] Calculate CGST, SGST/UTGST or IGST from the place of supply.
- **TAX-03** [R1] Support tax-inclusive and tax-exclusive prices in one bill.
- **TAX-04** [R1] Support exempt, nil-rated and non-GST items, and cess where configured.
- **TAX-05** [R1] Issue a tax invoice, bill of supply or plain bill according to registration type and items.
- **TAX-06** [R1] Number documents consecutively by series and financial year. No number is ever used twice.
- **TAX-07** [R1] Validate GSTIN format and check digit for business customers and suppliers.
- **TAX-08** [R1] Print the HSN code, taxable value and tax split where required.
- **TAX-09** [R1] Print on 58 mm and 80 mm thermal paper, A4 and A5.
- **TAX-10** [R1] Configure logo, header, footer, terms, and which fields print.
- **TAX-11** [R1] Save any document as a PDF.
- **TAX-12** [R1] Report GST by rate, HSN, business/consumer sale, purchase and credit note.
- **TAX-13** [R1] Apply one written rounding rule to line, tax and total.
- **TAX-14** [R2] Export data in the layout needed for GSTR-1 and GSTR-3B preparation.
- **TAX-15** [R2] Create an e-invoice (IRN and signed QR) through an authorised provider, queued when that service is unavailable.
- **TAX-16** [R2] Create an e-way bill from an invoice or transfer.
- **TAX-17** [R2] Print a payment QR and bill barcode on documents.
- **TAX-18** [R2] Design custom invoice layouts.

## Edge cases

- One bill mixes several rates, exempt items and a bill-level discount.
- An unregistered customer from another state buys at the counter.
- The financial year changes while the shop is open, or while a bill is on hold.
- The PC clock is wrong.

## Key entities

Tax rate, Tax rule, Document series, Invoice, Bill of supply, Credit note, Print template

## Success criteria

- **SC-1** An accountant-approved set of at least 50 sample bills calculates correctly to the paisa.
- **SC-2** Monthly GST totals always equal the sum of the documents.
- **SC-3** Many counters billing at once never issue the same number or leave an unexplained gap.
