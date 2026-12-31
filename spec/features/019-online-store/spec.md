# 019 Online store and digital catalogue

**Status:** Draft | **Prefix:** WEB | **Depends on:** 002, 003, 007, 017

Descriptions are written by people. AI text and AR try-on are out of scope.

## User stories

### Story 1: Share a catalogue (P1)
1. **Given** 20 chosen items, **When** I pick a layout, **Then** I get a PDF and a link with pictures and prices.

### Story 2: Take orders online (P2)
1. **Given** a published item with 5 in stock, **When** a customer orders 2, **Then** the order appears in the shop, 2 are reserved, and accepting it creates a bill.

## Requirements

- **WEB-01** [R2] Create a catalogue as a PDF, with a choice of layouts and with prices shown or hidden.
- **WEB-02** [R3] Publish a simple online shop with categories, search, product pages and cart.
- **WEB-03** [R3] Choose which items appear online, with their own price, pictures and description.
- **WEB-04** [R3] Keep online price and availability in step with the shop, holding back a safety quantity.
- **WEB-05** [R3] Receive, accept, reject, pack, dispatch and complete orders.
- **WEB-06** [R3] Take online payment or cash on delivery, and refund cancelled orders.
- **WEB-07** [R3] Turn an accepted order into a bill without retyping.
- **WEB-08** [R3] Set delivery areas, charges, pickup and opening hours.
- **WEB-09** [R3] Notify the customer when the order status changes.
- **WEB-10** [R3] Offer a documented connection for other online stores.

## Edge cases

- The shop is offline when an order arrives.
- The last unit is sold at the counter while someone is paying online.
- The price changes between cart and payment.

## Key entities

Catalogue, Online listing, Online order, Delivery zone, Stock reservation

## Success criteria

- **SC-1** With the shop online, stock changes appear in the store within 1 minute.
- **SC-2** Fewer than 1 in 200 online orders is rejected because the item was already sold.
