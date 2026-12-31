# 013 Staff, commission and payroll

**Status:** Draft | **Prefix:** HRM | **Depends on:** 001, 003

Logins and permissions are in 001.

## User stories

### Story 1: Pay fair commission (P1)
1. **Given** 2% commission and a ₹10,000 sale, **When** ₹2,000 of it is returned, **Then** commission is ₹160.
2. **Given** a sale shared equally by two salespeople, **When** I open the report, **Then** each is credited with half.

### Story 2: Run monthly salaries (P2)
1. **Given** attendance, an advance of ₹2,000 and a monthly salary, **When** I run payroll, **Then** I review net pay before posting, and can print slips.

## Requirements

- **HRM-01** [R2] Keep staff records with role, joining date, contact and salary details.
- **HRM-02** [R2] Set commission by person, item or category, as a percentage or amount.
- **HRM-03** [R2] Calculate commission on value after discounts and before tax, and reverse it on returns.
- **HRM-04** [R2] Report commission earned, paid and due, and print a payout receipt.
- **HRM-05** [R2] Report sales by salesperson for any period.
- **HRM-06** [R3] Record daily attendance, shifts, leave and holidays.
- **HRM-07** [R3] Record salary advances and recover them.
- **HRM-08** [R3] Calculate monthly pay from salary, attendance, commission, allowances and deductions.
- **HRM-09** [R3] Review, post and print or share salary slips.
- **HRM-10** [R3] Import attendance from a file exported by a biometric device.
- **HRM-11** [R3] Edit staff details in a grid.

## Edge cases

- A person joins or leaves mid-month.
- Goods are returned after commission was paid: carry the reversal forward.
- An advance is larger than the month's salary.

## Key entities

Staff member, Commission rule, Commission entry, Attendance, Leave, Advance, Payslip

## Success criteria

- **SC-1** Commission totals can be traced to individual bill lines.
- **SC-2** Payroll for 20 staff takes under 15 minutes after attendance is complete.
