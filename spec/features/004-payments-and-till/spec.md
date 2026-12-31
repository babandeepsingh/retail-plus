# 004 Payments and till

**Status:** Draft | **Prefix:** PAY | **Depends on:** 001, 003 | **Open question:** C-11

## User stories

### Story 1: Take payment (P1)
1. **Given** a ₹730 bill, **When** the customer pays ₹500 in cash and ₹230 by UPI, **Then** both are recorded and the bill is fully paid.
2. **Given** a ₹730 cash bill, **When** I enter ₹1,000, **Then** the screen shows ₹270 change.
3. **Given** a UPI payment, **When** I choose UPI, **Then** a QR for the exact amount appears, and I confirm after checking receipt.

### Story 2: Close the till (P1)
1. **Given** opening cash of ₹2,000, cash sales of ₹15,000 and a cash expense of ₹500, **When** I count ₹16,400, **Then** the system expects ₹16,500 and records a ₹100 shortage.

## Requirements

- **PAY-01** [R1] Accept cash, card, UPI, bank transfer, cheque and customer credit.
- **PAY-02** [R1] Split one bill across several modes and allow part payment on credit.
- **PAY-03** [R1] Calculate change, and offer exact-cash and common-note buttons.
- **PAY-04** [R1] Show a UPI QR containing the shop's UPI ID, amount and bill reference.
- **PAY-05** [R1] Mark cashier-confirmed UPI differently from gateway-confirmed UPI.
- **PAY-06** [R1] Record a reference number and note for non-cash payments.
- **PAY-07** [R1] Open a shift with a cash float and close it with a counted amount, by denomination if wanted.
- **PAY-08** [R1] Record cash added, cash removed and petty expenses during a shift.
- **PAY-09** [R1] Show expected, counted and difference at closing, and require a reason for a difference above a set limit.
- **PAY-10** [R1] Lock a closed shift. Corrections are new entries by a permitted user.
- **PAY-11** [R1] Report collection by mode, cashier, counter and day.
- **PAY-12** [R2] Take advances, and apply customer advances, store credit and gift vouchers.
- **PAY-13** [R2] Confirm UPI automatically through a payment gateway.
- **PAY-14** [R2] Reconcile card and UPI totals with bank settlements.
- **PAY-15** [R2] Track cheque status: received, deposited, cleared, bounced.

## Edge cases

- UPI payment arrives after the bill was switched to cash.
- A shift runs past midnight, or is left open from the previous day.
- A cheque bounces after the bill was marked paid.
- Card or UPI payment fails halfway through a split payment.

## Key entities

Payment, Payment mode, Shift, Cash movement, Settlement

## Success criteria

- **SC-1** For every bill, payments plus credit equal the total to the paisa.
- **SC-2** A cashier closes a normal shift in under 3 minutes.
