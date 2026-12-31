# 020 Open source, demo and customisation

**Status:** Draft | **Prefix:** OSS | **Depends on:** 001

Retail Plus is free, open-source software under AGPL-3.0. There are no paid plans, licence keys or locked features. Shops that want changes can request paid customisation by email. This replaces the earlier subscription draft (prefix SUB, retired).

## User stories

### Story 1: Look at the demo safely (P1)
1. **Given** a visitor who is not signed in, **When** they open any page except the public home and sign-in pages, **Then** they are sent to sign in. The same applies to direct requests to the server.
2. **Given** the read-only demo account, **When** its user tries to add, edit or delete anything, **Then** the server refuses.
3. **Given** the public demo, **When** a visitor looks for sign-up, **Then** there is none. The only logins are the fixed ones in the deployment's settings.

### Story 2: Set up a copy for a customer (P1)
1. **Given** a new customer, **When** the operator creates a database, fills in the environment settings and deploys, **Then** the customer has their own address, database and owner login, with no code change.

### Story 3: Ask for customisation (P2)
1. **Given** a contact email is configured, **When** a visitor chooses "Request customisation", **Then** their mail app opens with the address and subject filled in.
2. **Given** no contact email is configured, **When** the page loads, **Then** the option is hidden.

## Requirements

- **OSS-01** [R1] Include every feature in every copy, without plans or licence keys.
- **OSS-02** [R1] Require sign-in for all business pages and data, checked on the server.
- **OSS-03** [R1] Offer no sign-up in any form. No visitor can create an account or store data.
- **OSS-04** [R1] Provide an optional fixed read-only login that can view but never change data. It is off unless configured.
- **OSS-05** [R1] Configure each copy entirely through environment settings and the setup screen.
- **OSS-06** [R1] Give each customer a separate deployment and a separate database.
- **OSS-07** [R1] Label the demo clearly, use invented data only, and let the operator reset it.
- **OSS-08** [R1] Show a "Source code" link in every copy, pointing to the source of the version running, as AGPL requires.
- **OSS-09** [R1] Show a customisation contact when an email is configured.
- **OSS-10** [R1] Document how to install, update, back up and restore a copy.
- **OSS-11** [R1] Publish a home page with features, demo sign-in, source and contact links.
- **OSS-12** [R2] Provide contribution, security-reporting and code-of-conduct documents.
- **OSS-13** [R2] Provide searchable help pages.
- **OSS-14** [R2] Apply per-customer branding (logo, colours, name) through settings.

## Edge cases

- A setup setting is missing or wrong: the app names it and refuses to start half-configured.
- Two deployments are pointed at the same database by mistake.
- Customer copies fall behind the main version.
- A customised copy must offer its own modified source to its users.

## Key entities

Deployment settings, Demo data set

## Success criteria

- **SC-1** Every business page and every server action refuses a signed-out request, proved by an automated test over all of them.
- **SC-2** Following the guide, a new customer copy is live within 30 minutes.
