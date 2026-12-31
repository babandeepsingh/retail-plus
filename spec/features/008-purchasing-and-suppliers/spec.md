# 008 Purchasing and suppliers

**Status:** Draft | **Prefix:** PUR | **Depends on:** 002, 006, 007

Manual and spreadsheet entry only. Reading bills with AI is out of scope.

## User stories

### Story 1: Enter a supplier's bill (P1)
As a purchase clerk, I enter the bill once, and stock, cost and dues update.
1. **Given** a supplier bill, **When** I scan items and enter quantity, cost and tax, **Then** saving raises stock, updates cost and adds the amount to the supplier's balance.
2. **Given** an entered total that differs from the paper bill, **When** I save, **Then** I see the difference first.
3. **Given** the same supplier and bill number, **When** I enter it again, **Then** I am warned of a duplicate.

### Story 2: Pay suppliers (P1)
1. **Given** three unpaid bills, **When** I pay a lump sum, **Then** I can spread it across them, oldest first by default.

### Story 3: Order stock (P2)
1. **Given** items below minimum level, **When** I select them, **Then** a purchase order is drafted per supplier for me to review and send.

## Requirements

- **PUR-01** [R1] Store supplier name, contacts, GSTIN, address, bank details, payment terms and opening balance.
- **PUR-02** [R1] Enter purchases by scan, search or spreadsheet, creating missing items on the way.
- **PUR-03** [R1] Record quantity, free quantity, cost, discount, tax, MRP and selling price per line.
- **PUR-04** [R1] Spread freight, loading and other charges across item costs.
- **PUR-05** [R1] Show the cost change and resulting margin, and let the user update selling prices.
- **PUR-06** [R1] Save drafts. Only posting changes stock and balances.
- **PUR-07** [R1] Return goods to a supplier with a debit note.
- **PUR-08** [R1] Record supplier payments, full, part or advance, and match them to bills.
- **PUR-09** [R1] Show the supplier statement, outstanding amount and overdue bills.
- **PUR-10** [R1] Print labels for the quantities purchased.
- **PUR-11** [R2] Create, approve, print, close and cancel purchase orders, and track what is still to arrive.
- **PUR-12** [R2] Receive goods before the bill arrives, then match order, receipt and bill.
- **PUR-13** [R2] Record batch, expiry and serial numbers on receipt.
- **PUR-14** [R2] Record supplier credit notes and scheme discounts.
- **PUR-15** [R2] Compare suppliers by price history and lead time.
- **PUR-16** [R2] Import and export suppliers.

## Edge cases

- Goods arrive short, damaged or in excess.
- A posted purchase is wrong, but some of its stock has been sold.
- The supplier is unregistered or under composition, so there is no tax credit.

## Key entities

Supplier, Purchase order, Goods receipt, Purchase bill, Debit note, Supplier payment

## Success criteria

- **SC-1** A trained clerk enters a 20-line bill in under 5 minutes.
- **SC-2** The supplier balance always equals opening balance plus bills minus payments, returns and credits.
