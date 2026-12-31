# 017 Offline use, backup and data import

**Status:** Draft | **Prefix:** SYN | **Depends on:** 001 | **Open questions:** C-01, C-05

## User stories

### Story 1: Keep selling without internet (P1)
1. **Given** the internet fails, **When** I continue billing for two days, **Then** billing, printing, returns, purchases and reports still work.
2. **Given** the connection returns, **When** sync runs, **Then** every record arrives once, with nothing for the cashier to do.

### Story 2: Recover from a broken PC (P1)
1. **Given** a failed hard disk, **When** I sign in on a new PC and restore, **Then** the shop is back with all data up to the last backup or sync, and I am told exactly which time that is.

### Story 3: Leave the old software (P1)
1. **Given** items, customers, suppliers and balances in Excel, **When** I import them, **Then** I can check totals against the old system before going live.

## Requirements

- **SYN-01** [R1] Run every R1 feature without internet, except sending messages and online backup.
- **SYN-02** [R1] Show online, offline and last-synced state clearly.
- **SYN-03** [R1] Back up automatically every day and on demand, to a local drive and the cloud.
- **SYN-04** [R1] Encrypt backups and all data sent over the network.
- **SYN-05** [R1] Test each backup, and warn the owner if none has succeeded for 3 days.
- **SYN-06** [R1] Restore with a preview of the backup's date and contents, after saving the current state.
- **SYN-07** [R1] Import opening stock, items, customers, suppliers and balances from templates, with checking before saving.
- **SYN-08** [R1] Export all business data to Excel or CSV at any time.
- **SYN-09** [R1] Update the software without data loss, never during a sale, and with a way back.
- **SYN-10** [R2] Connect several PCs in one shop, and keep them billing if one of them or the network fails.
- **SYN-11** [R2] Sync so that retrying never creates duplicates.
- **SYN-12** [R2] Resolve conflicts by written rules. Stock and money entries are always added together, never overwritten.
- **SYN-13** [R2] List conflicts that need a person to decide.
- **SYN-14** [R2] Review deleted master records, and restore them.
- **SYN-15** [R2] Back up to the owner's own Google Drive.

## Edge cases

- Two counters sell the last unit while offline: both sales stand, and stock shows -1 for review.
- The disk fills up.
- A restored PC and the old PC are both used afterwards.
- Subscription expiry falls during an outage.

## Key entities

Sync queue entry, Conflict, Backup, Import batch, Export

## Success criteria

- **SC-1** 7 days offline with 500 bills a day sync with no loss or duplication.
- **SC-2** A shop with one year of data is restored on a new PC within 60 minutes on a 10 Mbps connection.
- **SC-3** Imported totals match the source file exactly.
