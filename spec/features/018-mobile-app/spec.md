# 018 Mobile use

**Status:** Draft | **Prefix:** MOB | **Depends on:** 003, 014, 017

The web app works in a phone browser from R1. This feature adds screens and scanning designed for phones, installed from the browser rather than an app store.

## User stories

### Story 1: Check the shop from anywhere (P1)
1. **Given** a paired phone, **When** the owner opens the app, **Then** they see today's sales, collection, dues and low stock, with the time shown.

### Story 2: Bill from the phone (P2)
1. **Given** a queue at the counter, **When** a salesperson scans items with the phone camera and completes a sale, **Then** the bill prints on the shop's printer and stock updates.

## Requirements

- **MOB-01** [R2] Pair by scanning a one-time QR code that expires within minutes.
- **MOB-02** [R2] Apply the same roles and permissions as the main app.
- **MOB-03** [R2] Show dashboard, sales, profit, stock, customers, suppliers, dues and expenses.
- **MOB-04** [R2] Check an item's price and stock by camera scan or search.
- **MOB-05** [R2] Create bills with camera scan, search, quantity, discount, split payment and UPI QR.
- **MOB-06** [R2] Print on the shop's printer or share a PDF.
- **MOB-07** [R2] Remove a lost phone remotely.
- **MOB-08** [R2] Alert the owner about large discounts, cancellations, till differences and low stock.
- **MOB-09** [Withdrawn] Offline figures. The product is online only.
- **MOB-10** [R3] Approve requests from the phone.
- **MOB-11** [R3] Count stock and receive transfers with the camera.

## Edge cases

- No shop browser is open when a phone bill is sent to its printer.
- The phone loses connection halfway through a bill.
- A staff member leaves with a paired phone.

## Key entities

Paired device, Notification

## Success criteria

- **SC-1** Pairing takes under 1 minute.
- **SC-2** The dashboard opens within 3 seconds on a 4G connection.
