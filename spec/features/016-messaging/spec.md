# 016 WhatsApp and SMS

**Status:** Draft | **Prefix:** MSG | **Depends on:** 003, 009 | **Open question:** C-10

In India, bulk SMS needs registered senders and templates, and business WhatsApp messages need approved templates and customer opt-in. "Unlimited" messaging, as Retail Daddy advertises, should not be promised.

## User stories

### Story 1: Send the bill (P1)
1. **Given** a customer with a mobile number, **When** I choose WhatsApp after billing, **Then** a message with the bill summary is ready to send.

### Story 2: Remind politely (P2)
1. **Given** customers with overdue balances, **When** I send reminders, **Then** each gets their own amount, and paid customers get none.

## Requirements

- **MSG-01** [R1] Open WhatsApp with a ready message for a bill, statement or reminder. The user attaches the PDF and sends it.
- **MSG-02** [R2] Send bills, receipts, quotations and reminders through an official WhatsApp provider.
- **MSG-03** [R2] Send the same kinds of message by SMS through a registered provider.
- **MSG-04** [R2] Manage templates with fields such as name, amount and due date.
- **MSG-05** [R2] Send offers and greetings only to customers who agreed.
- **MSG-06** [R2] Let customers opt out, and apply it at once.
- **MSG-07** [R2] Queue messages when the provider is unavailable, and drop those that are no longer true, such as a paid reminder.
- **MSG-08** [R2] Show sent, delivered and failed status, and cost.
- **MSG-09** [R2] Set quiet hours and a monthly spending limit.
- **MSG-10** [R2] Share product details and catalogues.

## Edge cases

- The mobile number belongs to someone else.
- The provider fails after accepting only part of a campaign.
- A bill is cancelled after it was sent.

## Key entities

Message, Template, Campaign, Consent, Provider account

## Success criteria

- **SC-1** Messaging problems never delay or block a bill.
- **SC-2** No marketing message goes to a customer without recorded consent.
