# Release 1 data model

**Status:** approved. Column details are settled in migrations. Tables are added in the step that first needs them.

## Rules

- One database holds one business. There is no shop ID to filter by, so one customer's data cannot appear in another's copy.
- Money is a whole number of paise. Quantities allow three decimals. Unit costs keep extra decimals, so averages stay accurate.
- Times are stored in UTC and shown in Indian time. Each bill also stores its business date.
- Bills copy the item name, HSN, price and tax rate at the time of sale, so reprints never change.
- Master records are deactivated. Posted documents are cancelled or reversed. Neither is deleted.

## Tables

| Area | Tables |
|---|---|
| Setup | `business`, `location`, `counter`, `setting` |
| Access | `audit_entry`, `login_throttle`. No user tables in R1. |
| Catalogue | `item`, `item_barcode`, `category`, `brand`, `unit`, `price_history` |
| Tax and numbering | `tax_rate`, `tax_rate_version`, `document_series` |
| Sales | `bill`, `bill_line`, `held_bill`, `estimate`, `estimate_line`, `sales_return`, `sales_return_line` |
| Money | `payment`, `shift`, `cash_movement`, `expense`, `expense_category` |
| Stock | `stock_movement`, `stock_balance`, `stock_adjustment` |
| Purchase | `supplier`, `purchase`, `purchase_line`, `purchase_return`, `purchase_return_line` |
| Balances | `customer`, `party_entry`, `payment_allocation` |
| Data | `import_batch`, `backup_log` |

## How the main ones connect

```mermaid
erDiagram
  ITEM ||--o{ ITEM_BARCODE : has
  ITEM ||--o{ BILL_LINE : "sold in"
  BILL ||--|{ BILL_LINE : contains
  BILL ||--o{ PAYMENT : "paid by"
  CUSTOMER |o--o{ BILL : buys
  SHIFT ||--o{ PAYMENT : collects
  BILL ||--o{ SALES_RETURN : "returned by"
  SUPPLIER ||--o{ PURCHASE : supplies
  PURCHASE ||--|{ PURCHASE_LINE : contains
  ITEM ||--o{ PURCHASE_LINE : "bought in"
  ITEM ||--o{ STOCK_MOVEMENT : moves
  LOCATION ||--o{ STOCK_MOVEMENT : at
  CUSTOMER ||--o{ PARTY_ENTRY : owes
  SUPPLIER ||--o{ PARTY_ENTRY : "is owed"
```

## Example: selling 2 packets of biscuits

Stock is 10. The customer pays ₹60 by UPI. One transaction does all of this:

| Step | Table | Change |
|---|---|---|
| 1 | `document_series` | Lock the row and take the next number |
| 2 | `bill`, `bill_line` | Add the bill, with name, price and tax copied in |
| 3 | `payment` | Add ₹60 by UPI, linked to the open shift |
| 4 | `stock_movement` | Add -2, linked to the bill |
| 5 | `stock_balance` | Change 10 to 8 |
| 6 | `audit_entry` | Record which login and when |

If any step fails, none are kept, and the number is not used. Two counters selling the same item wait for each other for a moment at step 5, so neither sale is lost.

## Rules the database enforces

| Rule | How |
|---|---|
| No duplicate bill on retry | Unique request key on `bill` |
| No repeated invoice number | Unique series, financial year and number |
| One barcode, one item | Unique barcode |
| History cannot be changed | App login may only add to and read `stock_movement`, `payment`, `party_entry` and `audit_entry` |
| Stock figure is right | A check, run on demand, compares `stock_balance` with the sum of movements |
| Returns never exceed sales | Bill lines are locked and checked inside the return transaction |
