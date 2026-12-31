# 007 Inventory

**Status:** Draft | **Prefix:** INV | **Depends on:** 001, 002 | **Open questions:** C-08, C-09

## User stories

### Story 1: Trust the stock figure (P1)
1. **Given** 10 units, **When** 3 are sold, 1 is returned and 5 are bought, **Then** stock is 13, and the history shows each movement with its document.

### Story 2: Correct the count (P1)
1. **Given** a system count of 24, **When** I count 20 on the shelf and choose a reason, **Then** an adjustment of -4 is recorded with my name.

### Story 3: Know what to reorder (P1)
1. **Given** a minimum level of 10, **When** stock falls to 10, **Then** the item appears in the low-stock list.

### Story 4: Avoid expired goods (P2)
1. **Given** batches expiring in 5, 25 and 80 days, **When** I open the expiry list, **Then** they appear under 7, 30 and 90 days, and expired batches cannot be sold.

## Requirements

- **INV-01** [R1] Record every change as a movement with item, location, quantity, cost, source document, user and time.
- **INV-02** [R1] Show stock on hand by item and location, always equal to the sum of movements.
- **INV-03** [R1] Enter opening stock singly or by import.
- **INV-04** [R1] Adjust stock with a reason: count, damage, theft, expiry, own use or found.
- **INV-05** [R1] Keep sellable and damaged stock separate, and write off or restore damaged goods.
- **INV-06** [R1] Set minimum and maximum levels per item, and list items to reorder.
- **INV-07** [R1] Allow, warn about or block negative stock, as the owner chooses.
- **INV-08** [R1] Value stock at weighted average cost, by item, category and in total.
- **INV-09** [R1] Record the rack or shelf location, and search by it.
- **INV-10** [R2] Track batches with manufacture and expiry dates, MRP, cost and price.
- **INV-11** [R2] Suggest the batch that expires first, and list batches expiring in 7, 30, 90 or any number of days.
- **INV-12** [R2] Track serial or IMEI numbers from purchase to sale and return.
- **INV-13** [R2] Run a stock count by category or rack using a scanner, with a difference review before posting.
- **INV-14** [R2] Show fast, slow and dead stock using a set number of days.

## Edge cases

- Sales continue during a stock count.
- A sale takes stock below zero, and the purchase is entered later at a different cost.
- A backdated purchase changes the average cost.

## Key entities

Stock movement, Stock balance, Batch, Serial number, Adjustment, Stock count, Rack

## Success criteria

- **SC-1** Balances rebuilt from movements match displayed balances for every item.
- **SC-2** A completed sale shows in stock on the same PC within 1 second.
