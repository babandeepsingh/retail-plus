# 009 Customers, credit and loyalty

**Status:** Draft | **Prefix:** CUS | **Depends on:** 003, 004

## User stories

### Story 1: Sell on credit (udhaar) (P1)
1. **Given** a customer with a ₹5,000 limit who owes ₹4,500, **When** I bill ₹800 on credit, **Then** I am warned, and need approval to continue.
2. **Given** a customer who owes ₹3,000, **When** they pay ₹1,000, **Then** the balance becomes ₹2,000 and a receipt prints.

### Story 2: Chase what is owed (P1)
1. **Given** several customers with dues, **When** I open the outstanding list, **Then** I see each balance, how long it has been due, and can open a statement.

### Story 3: Reward regular customers (P2)
1. **Given** 1 point per ₹100, **When** a member spends ₹1,250, **Then** they earn 12 points, which show on the bill.

## Requirements

- **CUS-01** [R1] Store name, mobile, address, GSTIN, type (retail or wholesale), group, notes and opening balance.
- **CUS-02** [R1] Find a customer by mobile or name while billing, and warn about duplicates.
- **CUS-03** [R1] Set a credit limit and payment terms per customer.
- **CUS-04** [R1] Record payments against specific bills or oldest first.
- **CUS-05** [R1] Show a dated statement of bills, payments and returns, with print and PDF.
- **CUS-06** [R1] List outstanding amounts by age, such as 0 to 30, 31 to 60 and over 60 days.
- **CUS-07** [R1] Show purchase history, visits and total spend.
- **CUS-08** [R1] Import and export customers.
- **CUS-09** [R2] Earn and redeem loyalty points under rules the owner sets, with expiry and limits.
- **CUS-10** [R2] Provide membership tiers, and cards that can be scanned.
- **CUS-11** [R2] Keep a points ledger, and reverse points on returns.
- **CUS-12** [R2] Record consent for marketing messages, and honour withdrawal.
- **CUS-13** [R2] Merge duplicate customers without losing history.
- **CUS-14** [R2] Delete or anonymise personal data on request, keeping records required by law.

## Edge cases

- One mobile number is shared by a family.
- A customer pays more than they owe: keep it as an advance.
- A bill is cancelled after its points were used.

## Key entities

Customer, Customer group, Customer payment, Credit terms, Loyalty rule, Loyalty entry, Consent

## Success criteria

- **SC-1** Customer balance always equals the sum of statement entries.
- **SC-2** A cashier finds or adds a customer in under 10 seconds.
