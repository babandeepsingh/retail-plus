# 005 Returns and exchange

**Status:** Draft | **Prefix:** RET | **Depends on:** 003, 004, 006, 007

## User stories

### Story 1: Return against a bill (P1)
1. **Given** a bill for 3 shirts, **When** one is returned, **Then** the refund matches what was paid after discounts, tax is reversed, and a credit note is issued.
2. **Given** that one shirt was already returned, **When** someone tries to return 3 more, **Then** only 2 are allowed.

### Story 2: Exchange (P1)
1. **Given** a ₹500 item exchanged for a ₹700 item, **When** I finish, **Then** the customer pays ₹200, and both stock movements are recorded.

### Story 3: Separate damaged goods (P1)
1. **Given** a damaged return, **When** I accept it, **Then** it goes to damaged stock and cannot be sold.

## Requirements

- **RET-01** [R1] Find the original bill by number, barcode on the bill, customer or item.
- **RET-02** [R1] Return a full bill, selected lines or part quantities, never more than was sold.
- **RET-03** [R1] Refund at the price actually paid, including a fair share of bill-level discounts.
- **RET-04** [R1] Use the original tax rate and issue a numbered credit note linked to the bill.
- **RET-05** [R1] Refund in cash, UPI, card, against dues or as store credit.
- **RET-06** [R1] Exchange items in one transaction and settle the difference.
- **RET-07** [R1] Record a reason, and mark each item sellable or damaged.
- **RET-08** [R1] Require permission for returns, and approval above a set value.
- **RET-09** [R2] Allow returns without a bill, with approval and a price limit.
- **RET-10** [R2] Set the return period, and mark items as non-returnable.
- **RET-11** [R2] Return to the original batch, and accept a serial-tracked item only if that serial was sold.
- **RET-12** [R2] Reverse loyalty points and commission in proportion.
- **RET-13** [R2] Show return history and patterns by customer and cashier.

## Edge cases

- Returning one item from a "buy 2 get 1" offer.
- Returning goods from a credit bill that was never paid: reduce the due first.
- The till does not have enough cash for the refund.
- The original bill belongs to an earlier financial year.

## Key entities

Return, Return line, Credit note, Store credit

## Success criteria

- **SC-1** Returning every line of any bill brings its net sale, tax and stock effect to zero.
- **SC-2** A cashier completes a single-item return in under 60 seconds.
