# 015 Multi-branch and warehouse

**Status:** Draft | **Prefix:** BRN | **Depends on:** 001, 007, 008, 017

Retail Daddy uses three applications (owner, outlet, warehouse). We specify one product in which role and location decide what a person sees.

## User stories

### Story 1: Move stock safely (P1)
1. **Given** 50 units sent to a branch, **When** the branch receives 48 and marks 2 damaged, **Then** the sender falls by 50, the branch rises by 48, and 2 are recorded as damaged in transit.
2. **Given** goods in transit, **When** I view stock, **Then** they appear as in transit, not at either location.

### Story 2: Ask for stock (P1)
1. **Given** a branch running low, **When** it raises a request, **Then** the warehouse can approve, part-supply or reject it, and the branch sees progress.

### Story 3: See the whole business (P1)
1. **Given** five branches, **When** the owner opens the dashboard, **Then** they see the total and each branch, with the time each last synced.

## Requirements

- **BRN-01** [R3] Create branches, warehouses and counters with address, GSTIN and invoice series.
- **BRN-02** [R3] Limit each user to assigned locations.
- **BRN-03** [R3] Share one catalogue, with prices, tax settings and offers that can differ by branch.
- **BRN-04** [R3] Request, approve, dispatch, receive and cancel transfers, with a printed challan.
- **BRN-05** [R3] Receive by scanning, and record short, excess and damaged quantities.
- **BRN-06** [R3] Return stock from branch to warehouse, and transfer between branches.
- **BRN-07** [R3] Issue the correct tax document when branches have different GST registrations.
- **BRN-08** [R3] Show stock, sales, profit, expenses and dues by branch and combined.
- **BRN-09** [R3] Let customers buy, return and use credit or points at any branch, if the owner allows it.
- **BRN-10** [R3] Let owners approve discounts, returns and transfers remotely.
- **BRN-11** [R3] Let branches raise tickets to head office and track them to closure.
- **BRN-12** [R3] Purchase centrally and distribute to branches.
- **BRN-13** [R3] Close a branch without losing its history.

## Edge cases

- A branch is offline while a transfer is sent to it.
- A return is made at a branch that never stocked the item.
- Two branches use the same customer credit limit while offline.

## Key entities

Branch, Warehouse, Stock request, Transfer, Transfer receipt, Internal ticket

## Success criteria

- **SC-1** Total stock across locations, plus in transit, is unchanged by any transfer except recorded losses.
- **SC-2** With internet available, a branch sale reaches the owner's view within 1 minute.
