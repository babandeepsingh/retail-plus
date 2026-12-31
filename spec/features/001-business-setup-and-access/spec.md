# 001 Business setup and access

**Status:** Draft | **Prefix:** SET | **Depends on:** none

A shop owner sets up the business once, then controls who can do what.

**Release 1 has no user accounts (decision C-17).** It has a fixed owner login and an optional fixed read-only login, both held in the deployment's settings. The owner login can do everything. Wherever another spec mentions a user's permission, limit or approval, that part starts in R2 with real accounts.

## User stories

### Story 1: Set up a shop (P1)
As an owner, I enter my shop's details so that bills are correct from the first sale.
1. **Given** a new installation, **When** the owner enters name, address, state and GST registration type, **Then** the shop is ready to bill with a default location, counter and invoice series.
2. **Given** a GSTIN with a wrong check digit, **When** the owner saves, **Then** the save is refused with a message that names the problem.

### Story 2: Limit staff access (P2)
As an owner, I give each person a role so that cashiers cannot change prices or see profit.
1. **Given** a cashier without discount permission, **When** they try to give a discount, **Then** it is blocked unless a manager approves on the spot.
2. **Given** a blocked user, **When** they next try to sign in or save, **Then** access is refused.

### Story 3: See who did what (P1)
1. **Given** a cancelled bill, **When** the owner opens the activity log, **Then** it shows the user, time, counter, reason and the original bill.

## Requirements

- **SET-01** [R1] Store business name, logo, address, state, phone, email, GSTIN, registration type (regular, composition, unregistered) and bank details.
- **SET-02** [R1] Apply changed business details to new documents only. Issued documents keep their original details.
- **SET-03** [R1] Record the location and counter on every transaction.
- **SET-04** [R2] Provide starter roles: owner, manager, cashier, purchase, stock and read-only viewer.
- **SET-05** [R2] Let the owner set view, create, edit, cancel, approve and export permission by module.
- **SET-06** [R2] Control these separately: price change, discount limit, bill edit and cancellation, returns, stock adjustment, cost and profit view.
- **SET-07** [R2] Support manager approval on the cashier's screen, recording both people.
- **SET-08** [R2] Lock the screen after a set idle time, and allow quick user switching by PIN.
- **SET-09** [R1] Keep an activity log that no user can edit, covering sign-ins, sensitive actions and before/after values.
- **SET-10** [R1] Limit repeated failed sign-ins and store credentials securely.
- **SET-11** [Withdrawn] Several businesses in one copy. Each business has its own deployment.
- **SET-12** [R2] Show registered devices, and let the owner approve or remove one.
- **SET-13** [R2] Set reminders with a date and time, and keep a contact directory with private contacts.
- **SET-14** [R3] Allow sign-in by QR code for staff devices.
- **SET-15** [R1] Sign in with a fixed username and password from the deployment's settings, never from the source code. Offer no sign-up, password reset or user screens.
- **SET-16** [R1] Let the operator change the login by changing the settings and redeploying, which also signs everyone out.

## Edge cases

- The last active owner cannot be removed or demoted.
- An owner who forgets their password is given a new one by the operator, who changes the settings.
- A shop that moves from composition to regular registration mid-year keeps its old documents unchanged.

## Key entities

Business, Location, Counter, User, Role, Permission, Device, Activity entry

## Success criteria

- **SC-1** A new owner reaches a first test bill within 15 minutes without help.
- **SC-2** Every restricted action is refused for every role that lacks it, including when attempted outside the normal screens.
