# 003 Counter billing (POS)

**Status:** Draft | **Prefix:** POS | **Depends on:** 001, 002, 004, 006, 007 | **Open question:** C-08

The most important screen in the product.

## User stories

### Story 1: Bill by scanning (P1)
As a cashier, I scan items and finish the bill without touching the mouse.
1. **Given** an open bill, **When** I scan an item, **Then** it is added with price, tax and running total. Scanning it again raises the quantity.
2. **Given** an unknown barcode, **When** I scan it, **Then** a distinct sound and message appear, and nothing is added.
3. **Given** two counters, **When** both bill at once, **Then** each bill has its own number, and stock reflects both.

### Story 2: Serve the next customer while one waits (P1)
1. **Given** a half-finished bill, **When** I hold it, **Then** the screen clears, and I can recall it later on the same counter with all its lines.

### Story 3: Fix a mistake (P1)
1. **Given** a completed bill, **When** a permitted user cancels it with a reason, **Then** stock, payments and customer balance reverse, and the invoice number stays on record as cancelled.

### Story 4: Bill by touch (P2)
1. **Given** the touch panel, **When** I tap a category and then a product picture, **Then** the item is added and its stock is shown.

### Story 5: Turn a quotation into a bill (P2)
1. **Given** an accepted quotation, **When** I convert it, **Then** a bill opens with the quoted prices, stays editable, and links back to the quotation.

## Requirements

- **POS-01** [R1] Add items by barcode, code or name.
- **POS-02** [R1] Edit quantity, including decimal weights, and remove lines.
- **POS-03** [R1] Give line and bill discounts by percentage or amount, within the user's limit.
- **POS-04** [R1] Choose a customer or create one from the billing screen. Walk-in is the default.
- **POS-05** [R1] Switch between retail and wholesale prices.
- **POS-06** [R1] Show subtotal, discount, tax, round-off, total and savings against MRP at all times.
- **POS-07** [R1] Hold, recall and discard bills. Held bills are saved on the server, survive a restart and do not reduce stock.
- **POS-08** [R1] Complete a bill in one step: number it, post stock and payment, then print.
- **POS-09** [R1] Never create a duplicate bill when a key is pressed twice or power fails.
- **POS-10** [R1] Preview, print, reprint (marked as duplicate) and search old bills by number, date, customer, item or amount.
- **POS-11** [R1] Cancel a bill with permission and a reason. Completed bills are corrected by cancelling and rebilling, or by a return.
- **POS-12** [R1] Copy an old bill into a new one at current prices.
- **POS-13** [R1] Do every common action by keyboard, with visible shortcuts.
- **POS-14** [R1] Warn about low or negative stock, sale below minimum price and unusual quantity.
- **POS-15** [R1] Add notes to a bill or a line.
- **POS-16** [R1] Create estimates that have their own number series and do not affect stock or accounts.
- **POS-17** [R2] Offer a touch panel with pictures, categories, favourites and recent items.
- **POS-18** [R2] Create quotations with a validity date, and convert quotations and estimates into bills.
- **POS-19** [R2] Tag one or more salespeople on a bill or a line.
- **POS-20** [R2] Pick batch, expiry and serial number for tracked items. Block expired batches.
- **POS-21** [R2] Read weight-embedded barcodes and live scale weight.
- **POS-22** [R2] Bill services on their own or with goods.
- **POS-23** [R2] Issue proforma invoices and delivery challans.
- **POS-24** [R2] Print a daily token number on bills when enabled.

## Edge cases

- The price or tax rate changes while a bill is on hold: recalculate, and tell the cashier.
- The printer fails after saving: the bill stays saved, and can be printed again.
- Power fails during payment: after restart, the bill is either fully saved or still open.
- Two items share one supplier barcode: the cashier chooses.

## Key entities

Bill, Bill line, Held bill, Estimate, Quotation

## Success criteria

- **SC-1** A scanned item appears within 100 ms with 20,000 active items, and within 1 second for larger catalogues.
- **SC-2** A trained cashier completes a 10-item cash bill in under 45 seconds.
- **SC-3** 1,000 completed sales with forced shutdowns and connection failures produce no lost, duplicate or partly posted bill.
