# 014 Reports and dashboards

**Status:** Draft | **Prefix:** RPT | **Depends on:** all transaction features

Retail Daddy lists dozens of reports that differ only by filter or grouping. We build fewer reports with good filters and grouping.

## User stories

### Story 1: How did today go? (P1)
1. **Given** a trading day, **When** the owner opens the dashboard, **Then** they see sales, bills, average bill, payment split, returns, dues and low stock, and can open the bills behind each figure.

### Story 2: Where do I make money? (P1)
1. **Given** a month of sales, **When** I group profit by category, **Then** I see sales, cost, profit and margin, with loss-making lines highlighted.

### Story 3: Share a report (P1)
1. **Given** a filtered report, **When** I export it, **Then** the Excel or PDF file contains the same filters, rows and totals.

## Requirements

- **RPT-01** [R1] Dashboard for today, yesterday, week, month or custom dates.
- **RPT-02** [R1] Sales report grouped by day, bill, item, category, brand, customer, cashier, counter or payment mode.
- **RPT-03** [R1] Purchase report grouped by day, bill, item, category or supplier.
- **RPT-04** [R1] Stock reports: current, low, negative, valuation, movement and adjustments.
- **RPT-05** [R1] Profit report by bill, item, category, brand and customer.
- **RPT-06** [R1] Customer and supplier outstanding reports.
- **RPT-07** [R1] Day-end summary with sales, returns, collection, expenses, dues and till difference.
- **RPT-08** [R1] Control reports: cancelled bills, reprints, discounts, price changes, deleted held bills.
- **RPT-09** [R1] Filter, sort, drill down, print, and export to Excel and PDF.
- **RPT-10** [R1] Show cost and profit only to permitted users, including in exports.
- **RPT-11** [R2] Best, slow and dead items, stock ageing and sell-through.
- **RPT-12** [R2] Expiry, batch, serial, offer, loyalty and commission reports.
- **RPT-13** [R2] Compare periods, and show sales by hour.
- **RPT-14** [R2] Save filters as named reports, and send a scheduled daily summary.
- **RPT-15** [R3] Compare branches and show combined totals.

## Edge cases

- A bill is made after midnight in a shift that began the day before.
- A report runs while billing continues.
- An item has been recategorised since it was sold.

## Key entities

No new business records. Saved report, Scheduled report

## Success criteria

- **SC-1** The same figure agrees in every report that shows it.
- **SC-2** One month of data at 500 bills a day opens within 3 seconds.
- **SC-3** Running any report does not slow billing below its own targets.
