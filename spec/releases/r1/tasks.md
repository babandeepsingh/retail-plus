# Release 1 tasks

Tasks are detailed one step at a time, because each step teaches us something about the next. The full order is in the [plan](plan.md#build-order).

## Step 1: Fixed login, shop settings, activity log, demo live

| Task | Requirements | Proof | Done |
|---|---|---|:---:|
| Settings check that names what is missing | OSS-05 | `tests/login.test.ts` | Yes |
| Owner and optional read-only login | SET-15, SET-16, OSS-03, OSS-04 | `tests/login.test.ts` | Yes |
| Limit wrong passwords, using a table of fixed size | SET-10 | `tests/login.test.ts` | Yes |
| Every API and page checks the login | OSS-02 | `tests/access.test.ts` | Yes |
| Shop details, GSTIN check, first location and counter | SET-01, SET-03, TAX-07 | `tests/shop.test.ts` | Yes |
| Activity log that cannot be edited | SET-09 | `tests/shop.test.ts` | Yes |
| Home page, demo banner, source and contact links | OSS-01, OSS-07, OSS-08, OSS-09, OSS-11 | Browser check | Yes |
| Install guide | OSS-06, OSS-10 | `docs/install.md` | Yes |
| Demo live on Vercel and Neon | Plan, step 1 | Live check. Waiting for the owner to set the login. | Partly |

Left for later steps, when there is something to apply them to:

- Invoice series (001, story 1) and unchanged details on issued bills (SET-02): step 3
- Invented demo products and the reset command (OSS-07): step 2
- Backup and restore instructions (OSS-10): step 7

## Step 2: Products, units, tax rates, import, bulk edit

Not detailed yet.
