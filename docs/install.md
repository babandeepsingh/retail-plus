# Install a copy

Each shop has its own deployment and its own database. No code changes are needed.

## You need

- Node.js 22 or newer
- Postgres 17 or newer
- For hosting: Vercel, or any server that runs Node.js

## Settings

[.env.example](../.env.example) lists every setting and what it is for. Never commit real values, because this repository is public.

Use two database logins:

- `DATABASE_ADMIN_URL`: owns the tables. Used only for migrations.
- `DATABASE_URL`: used by the app. Migrations give it limited rights, so it cannot change the activity log.

## Run it on your computer

1. Create a database and a second login for the app.
2. Copy `.env.example` to `.env.local` and fill it in.
3. Run `npm ci`, `npm run db:migrate`, then `npm run dev`.
4. Open http://localhost:3000, sign in and enter the shop's details.

## Deploy to Vercel with Neon

1. In Neon, create a project in the region closest to the shop. Create a `retail_app` role with read and write access.
2. In Vercel, create a project from this repository.
3. Under **Settings > Environment Variables**, add the settings for **Production** only. Previews must not reach a live database.
4. Deploy. Production builds apply migrations automatically.

`vercel.json` runs the app in Singapore. Change `regions` if your database is elsewhere.

## Change the username or password

Edit `OWNER_USERNAME` or `OWNER_PASSWORD` and redeploy. Everyone signed in with the old login is signed out.

## Behind your own proxy

Wrong passwords are limited by visitor address, read from `X-Forwarded-For`. Your proxy must overwrite that header, not pass on what the visitor sent.

## Run the tests

Point `TEST_DATABASE_ADMIN_URL` at a local Postgres superuser, then run `npm test`. The tests delete and recreate a database named `retail_plus_test`, so never use a live server.
