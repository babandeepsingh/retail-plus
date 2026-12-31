# 012 Accounts, banking and expenses

**Status:** Draft | **Prefix:** ACC | **Depends on:** 003 to 009

Shop-level accounts an owner understands, and an accountant can use.

## User stories

### Story 1: Record expenses (P1)
1. **Given** ₹300 spent on petrol from the till, **When** I record it, **Then** a voucher prints with space for a signature, and expected till cash falls by ₹300.

### Story 2: See profit (P2)
1. **Given** a finished month, **When** I open profit and loss, **Then** I see sales, cost of goods, expenses and net profit, and can open the entries behind each figure.

### Story 3: Match the bank (P2)
1. **Given** a cash deposit, **When** I record it, **Then** cash falls and the bank balance rises by the same amount.

## Requirements

- **ACC-01** [R1] Record expenses with category, payee, mode, note and attachment, and print a voucher.
- **ACC-02** [R1] Manage income and expense categories.
- **ACC-03** [R1] Show a cash book and day book for any date range.
- **ACC-04** [R2] Post balanced double entries automatically from sales, purchases, returns, payments and expenses.
- **ACC-05** [R2] Manage bank accounts, deposits, withdrawals and transfers.
- **ACC-06** [R2] Show ledgers, trial balance, profit and loss, and balance sheet.
- **ACC-07** [R2] Lock a finished period. Reopening it needs owner permission.
- **ACC-08** [R2] Enter journal vouchers and opening balances.
- **ACC-09** [R2] Import a bank statement and match its entries.
- **ACC-10** [R2] Export accounts for an accountant in Excel, and in a format Tally can import.
- **ACC-11** [R3] Print cheques aligned to common Indian cheque leaves, and keep a cheque register.
- **ACC-12** [R3] Set up repeating expenses such as rent.

## Edge cases

- An expense is entered in the wrong month after that month was locked.
- Stock value changes because of a backdated purchase.
- An owner takes cash for personal use: record as drawings, not as an expense.

## Key entities

Account, Journal entry, Expense, Bank account, Voucher, Period

## Success criteria

- **SC-1** The trial balance always balances.
- **SC-2** Sales, stock and dues in accounts equal the same figures in the operational reports.
