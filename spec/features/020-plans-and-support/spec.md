# 020 Plans, subscription and support

**Status:** Draft | **Prefix:** SUB | **Depends on:** 001 | **Open questions:** C-03, C-12

How the product is sold and supported. Applies only if it is sold to other shops. See [Retail Daddy's pricing](../../research/pricing.md).

## User stories

### Story 1: Try, then buy (P1)
1. **Given** a new shop, **When** the owner signs up, **Then** they get a full trial without card details, and see the days left.
2. **Given** a trial shop, **When** the owner pays, **Then** the plan starts at once and all data stays.

### Story 2: Never be locked out of my own data (P1)
1. **Given** an expired plan after the grace period, **When** the owner opens the app, **Then** new bills are blocked, but viewing, reprinting and export still work.

### Story 3: Get help (P2)
1. **Given** a problem, **When** the owner raises a ticket in the app, **Then** they get a number and can follow replies there.

## Requirements

- **SUB-01** [R2] Offer plans with published prices, stating GST, included counters and support.
- **SUB-02** [R2] Provide a free trial without card details.
- **SUB-03** [R2] Pay online by UPI, card or netbanking, with optional automatic renewal.
- **SUB-04** [R2] Issue a GST invoice for each payment.
- **SUB-05** [R2] Upgrade, downgrade and cancel without contacting sales, showing the cost first.
- **SUB-06** [R2] Control features and counter numbers by plan, checked offline with a grace period.
- **SUB-07** [R2] Remind before renewal and after a failed payment.
- **SUB-08** [R2] Keep viewing, reprinting and export available after expiry.
- **SUB-09** [R2] Raise and track support tickets with attachments.
- **SUB-10** [R2] Provide searchable help pages and tutorial videos.
- **SUB-11** [R2] Give our support staff access to a shop's data only with the owner's approval, for limited time, and logged.
- **SUB-12** [R2] Publish a public site with features, pricing, contact, privacy, terms and refund policy.
- **SUB-13** [R3] Run a referral programme with codes, discounts and rewards.
- **SUB-14** [R3] Sell add-ons such as extra counters, branches and message credits.

## Edge cases

- Payment succeeds but confirmation arrives late.
- The plan expires while the shop is offline or during trading hours.
- A downgrade leaves more counters or users than the new plan allows.

## Key entities

Plan, Subscription, Entitlement, Payment, Referral, Support ticket

## Success criteria

- **SC-1** A new owner goes from sign-up to a working trial within 10 minutes.
- **SC-2** A successful payment activates the plan within 1 minute in 99% of cases.
- **SC-3** Prices on the site always equal the amount charged.
