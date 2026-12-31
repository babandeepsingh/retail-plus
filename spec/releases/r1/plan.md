# Release 1 technical plan

**Status:** approved 2026-12-31, step 1 in progress | **Covers:** all `[R1]` requirements

## Shape

One Next.js application and one Postgres database per deployment. A customer copy is the same code with different environment settings.

| Concern | Choice | Why |
|---|---|---|
| App | Next.js 16, React 19, TypeScript | Owner's choice. Screens and server code in one project. |
| Database | Postgres 17 or newer, on Neon for our copies | Owner's choice. Works on any Postgres, so self-hosters are not tied to Neon. |
| Database access | Drizzle ORM with the standard `pg` driver | Typed SQL and reviewable migrations. Saving a bill needs a real multi-step transaction. |
| Sign-in | Fixed username and password from the deployment settings, with a signed cookie | Owner's choice (C-17). No accounts, no sign-up, nothing for a stranger to fill. |
| API | Next.js route handlers under `/api` in the same project | One backend, no separate service. Vercel runs these as functions automatically. They also run on any Node.js server. |
| Input checking | Zod, on the server for every action | One definition for form and server |
| Screens | Tailwind CSS. shadcn/ui components are added when a screen needs one. | Plain HTML controls cover step 1 |
| Tests | Vitest for calculations, real Postgres for transactions, Playwright for the counter | Money and stock errors come from the database layer, so it is not mocked |
| Hosting | Vercel, functions in Singapore | Next to the database. Neon has no India region. |

Exact versions are pinned when the project is created.

## Key decisions

1. **Saving a bill.** One database transaction assigns the number, writes the bill, payments and stock movements, and updates balances. All succeed or none do.
2. **Safe retries (SYN-11).** The browser creates a unique key per bill. The database refuses a second bill with that key and returns the first.
3. **Fast scanning.** The billing screen loads a compact item list when it opens and refreshes it in the background, so a scan needs no server trip. The server rechecks prices and tax on save, and tells the cashier if anything changed.
4. **Access.** Every API request goes through one check: signed in, and not read-only if it changes data. The check runs before any database query. An automated test calls every API signed out and as the viewer. Repeated wrong passwords are slowed down.
5. **History cannot be edited.** The app's database login has no right to update or delete stock movements, payments or audit entries.
6. **Printing.** Thermal and A4 bills are web pages with print styles. PDF comes from the browser's print dialog in R1.
7. **Rounding.** Calculate tax per line to the paisa, then round the bill total to the rupee with a visible round-off line. The accountant must confirm this.

## Demo

- Public home and sign-in pages. Everything else needs sign-in.
- No sign-up and no user table. The owner login is known only to the operator.
- An optional read-only login, for showing the demo to someone.
- Invented grocery data, a visible "Demo" banner, and a manual reset command.
- Search engines are told not to index it.

## Environment settings

| Name | Purpose | Secret |
|---|---|:---:|
| `DATABASE_URL` | Everyday database login with limited rights | Yes |
| `DATABASE_ADMIN_URL` | Migrations and setup only | Yes |
| `OWNER_USERNAME`, `OWNER_PASSWORD` | The full-access login, at least 12 characters. Kept only in the host's encrypted settings, never in the database or code. | Yes |
| `VIEWER_USERNAME`, `VIEWER_PASSWORD` | Read-only login. Off when empty. | Yes |
| `AUTH_SECRET` | Signs the login cookie. Different for every copy. | Yes |
| `APP_URL` | Address of this copy | No |
| `SOURCE_URL` | Source of the running version (AGPL) | No |
| `DEMO_MODE` | Shows the demo banner and allows reset | No |
| `CONTACT_EMAIL` | Customisation contact. Hidden when empty. | No |
| `CRON_SECRET`, `BACKUP_*` | Automatic daily backup. Only for copies used by a real shop, not the demo. | Yes |

The repository is public, so no username or password is ever written in the code.

## New customer copy

1. Create a Neon project in Singapore.
2. Create a Vercel project from the repository and fill in the settings.
3. Run migrations.
4. Deploy, connect the customer's domain, sign in and enter the shop's details.

Customer-specific code lives in a separate repository or branch. Its `SOURCE_URL` must point to source that the customer's users can obtain.

## Build order

Each step ends with something working on the demo.

| Step | Result | Specs |
|---|---|---|
| 1 | Fixed login, shop settings, activity log, demo live | 001, 020 |
| 2 | Products, units, tax rates, import, bulk edit | 002, 006 |
| 3 | **Billing, payments, till, stock and printing** | 003, 004, 006, 007 |
| 4 | Purchases, suppliers and returns | 005, 008 |
| 5 | Customer credit, expenses, WhatsApp link | 009, 012, 016 |
| 6 | Labels, reports, GST report, export | 011, 014, 006 |
| 7 | Backup download, restore test, performance test, install guide | 017, 020 |

The demo has no scheduled jobs. Automatic daily backup is added before the first real shop goes live, because that shop's data cannot be recreated.

## Limits and risks

| Risk | Response |
|---|---|
| Everyone shares one login, so the activity log cannot tell staff apart | Accepted in C-17. Fine for a demo or owner-run shop. Staff accounts come in R2. |
| No internet means no billing | Accepted in C-01. Recommend a phone hotspot as a spare connection. |
| Neon's free plan sleeps after 5 idle minutes | The first request after a pause is slower. Fine for a demo. |
| Free Neon keeps 6 hours of history and 1 GB per project | Daily backup must work before a real shop starts |
| Free compute is 100 unit-hours a month | About 400 hours at the smallest size, or 13 hours a day. Busy shops need a paid database. |
| Vercel's free plan is for non-commercial use | Use it for the demo. Real shops need Pro or other hosting. |
| Drizzle's migration generator pulls in an old esbuild with moderate warnings | Developer tool only. It is not part of the deployed app. |
| Browser printing shows a dialog | Document silent-printing setup. Test with the pilot shop's printer. |
| GST mistakes | Accountant approves the sample bills before any real use |

## Approved

The owner approved the choices above on 2026-12-31, including C-08 (warn on negative stock), C-09 (average cost), a `main` branch for production, and one Neon and one Vercel project named `retail-plus`. Work is tracked in [tasks.md](tasks.md).
