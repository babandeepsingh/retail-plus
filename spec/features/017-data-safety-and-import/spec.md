# 017 Data safety and import

**Status:** Draft | **Prefix:** SYN | **Depends on:** 001

The product is online only (decision C-01). This feature makes a lost connection safe, protects the shop's data, and brings in data from old software.

## User stories

### Story 1: Lose the connection without losing the sale (P1)
1. **Given** an open bill, **When** the internet drops, **Then** a clear message appears, the lines stay on screen, and Complete is disabled until the connection returns.
2. **Given** the connection drops just as I press Complete, **When** it returns and I retry, **Then** exactly one bill exists.

### Story 2: Get data back (P1)
1. **Given** a damaged database, **When** the operator restores the latest backup, **Then** the shop is back with data up to that backup, and its time is shown.

### Story 3: Leave the old software (P1)
1. **Given** items, customers, suppliers and balances in Excel, **When** I import them, **Then** I can check totals against the old system before going live.

## Requirements

- **SYN-01** [Withdrawn] Offline operation of every R1 feature. Replaced by SYN-16 after decision C-01.
- **SYN-02** [R1] Show clearly when the connection is lost and when it returns.
- **SYN-03** [R1] Let the owner download a backup on demand. Copies used by a real shop also back up automatically every day to private storage. The demo does not.
- **SYN-04** [R1] Encrypt backups and all data sent over the network.
- **SYN-05** [R1] Test each backup, and where daily backup is on, warn the owner if none has succeeded for 3 days.
- **SYN-06** [R1] Provide a documented and tested way to restore a backup into a new database.
- **SYN-07** [R1] Import opening stock, items, customers, suppliers and balances from templates, with checking before saving.
- **SYN-08** [R1] Export all business data to Excel or CSV at any time.
- **SYN-09** [R1] Update the software without data loss, with a way back.
- **SYN-10** [Withdrawn] Connecting several PCs locally. Any number of browsers can now bill at once.
- **SYN-11** [R1] Make every save safe to retry, so that a repeated request never creates a duplicate.
- **SYN-12** [Withdrawn] Offline conflict rules.
- **SYN-13** [Withdrawn] Offline conflict list.
- **SYN-14** [R2] Review deleted master records, and restore them.
- **SYN-15** [R2] Back up to the owner's own Google Drive.
- **SYN-16** [R1] Keep an unfinished bill in the browser, so that a refresh or lost connection does not clear it.

## Edge cases

- The bill was saved, but the reply never reached the browser.
- Two counters sell the last unit at the same moment.
- An update is released while a cashier is billing.
- An import file is uploaded twice.

## Key entities

Backup, Import batch, Export, Request key

## Success criteria

- **SC-1** 1,000 sales with random connection failures and retries produce no lost, duplicate or partly saved bill.
- **SC-2** A backup with one year of data is restored to a new database within 60 minutes.
- **SC-3** Imported totals match the source file exactly.
