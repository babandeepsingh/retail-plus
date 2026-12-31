# 010 Offers and discounts

**Status:** Draft | **Prefix:** OFR | **Depends on:** 002, 003, 009

Manual discounts are part of 003. This feature covers automatic ones.

## User stories

### Story 1: Offers apply themselves (P1)
1. **Given** "buy 2 get 1 free", **When** 3 are scanned, **Then** one is free, and the bill names the offer.
2. **Given** 10% off for 10 to 49 pieces and 20% off for 50 or more, **When** the quantity goes from 49 to 50, **Then** the discount changes to 20% at once.

### Story 2: Clear slow stock (P2)
1. **Given** a rack with a 20% weekend offer, **When** the weekend ends, **Then** normal prices return without any action.

## Requirements

- **OFR-01** [R2] Create offers by item, category, brand, rack, customer or customer group.
- **OFR-02** [R2] Support percentage off, amount off, fixed price, buy X get Y, quantity tiers, bill-value discount and free gift.
- **OFR-03** [R2] Set start, end, days of the week and time of day.
- **OFR-04** [R2] Decide between overlapping offers by priority, and by whether they can combine.
- **OFR-05** [R2] Show the offer and saving on screen and on the bill.
- **OFR-06** [R2] Warn when an offer takes an item below cost or minimum price.
- **OFR-07** [R2] Issue gift vouchers and coupons with code, value, expiry and use limit.
- **OFR-08** [R2] Set special prices per customer or group.
- **OFR-09** [R2] Pause or end an offer immediately.
- **OFR-10** [R2] Report sales, discount given and margin per offer.
- **OFR-11** [R2] Test an offer on a sample bill before starting it.

## Edge cases

- An item is removed after a free item was given.
- One coupon is used on two counters at the same moment.
- A buy X get Y offer covers items with different tax rates.

## Key entities

Offer, Offer condition, Offer reward, Voucher, Customer price

## Success criteria

- **SC-1** The same bill always gets the same offers, whatever order items are scanned in.
- **SC-2** With 200 active offers, adding an item still takes under 150 ms.
