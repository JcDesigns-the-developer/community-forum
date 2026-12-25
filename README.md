# Community Forum

A self-hosted, Tor-compatible discussion forum built with Node.js, Express and SQLite. It keeps a compact, classic forum layout rather than a social-feed interface. GitHub stores the application source; live accounts, messages and posts stay in the server's local SQLite database.

## Features

- Pseudonymous registration and login with bcrypt password hashing
- SQLite persistence and hashed server-side session tokens
- Forum sections, threads, replies, search and member profiles
- Editable profile bios and recent-thread listings
- Private member-to-member messages
- Thread bookmarks and lightweight reactions
- Reports, bans, thread locking and administrative controls
- Rate limiting, Helmet security headers, escaped user-generated content and bounded request bodies
- No third-party CDN or client-side analytics dependencies
- Tor hidden-service example and Docker deployment option

## Forum sections

General Discussion, Technology, Support, Security Research, Reverse Engineering, Development, Privacy & OPSEC, Labs & CTF, and Marketplace.

The marketplace is intended for lawful goods and services only. Do not use this software to facilitate unauthorized access, stolen credentials or data, malware distribution, or other criminal activity. The community rules are intentionally short:

1. Don't spam.
2. Don't compromise the site.

Operators remain responsible for responding to valid legal requests and serious abuse reports.

## Requirements

- Node.js 20 or newer
- npm
- Linux recommended for a public deployment

## Local development

```bash
cp .env.example .env
# Change ADMIN_PASSWORD before first startup.
npm install
npm start
```

Open http://127.0.0.1:3000. The configured admin account is created on first startup if it does not already exist. Set a long, unique admin password before launching.

For development with automatic restarts:

```bash
npm run dev
```

## Docker

```bash
docker compose up -d --build
```

The Compose file binds the application to localhost and persists SQLite data in the local `data/` directory. Configure the admin credentials in `.env` before first boot.

## Tor onion service

Keep the application bound to 127.0.0.1. Configure Tor to forward the onion service to the local application port using `tor/torrc.example`. Then restart Tor and read the hostname generated in the configured `HiddenServiceDir`.

Do not expose the application port directly to the public internet. For a larger deployment, put a local reverse proxy in front of the app, configure HTTPS for any clearnet access, and apply host-level firewall rules.

## Backups and operations

- Back up the SQLite database regularly while the app is stopped, or use SQLite's online backup API.
- Keep `.env`, database files, Tor private keys and logs out of Git.
- Use a dedicated unprivileged system account.
- Keep Node.js and dependencies updated.
- Test restores before relying on backups.
- Review reports and maintain an operator contact for abuse and legal requests.
- Do not promise anonymity: Tor can hide a visitor's network address from the application operator in some configurations, but it does not make user behavior or server operations inherently anonymous.

## Security notes

This is a community project starter, not a security-audited service. Before accepting public users, review `SECURITY.md`, add a tested CSRF strategy for the exact deployment topology, configure a reverse proxy with strict limits, set up automated backups, and perform an independent security review. Never treat a Tor onion address as a substitute for application security.

## License

See `LICENSE`.
