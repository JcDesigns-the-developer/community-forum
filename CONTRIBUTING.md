# Contributing

Small, focused pull requests are preferred.

- Keep the compact, classic forum layout.
- Avoid adding external CDN dependencies or analytics.
- Escape user-generated content in every HTML rendering path.
- Validate input on the server even when the browser also validates it.
- Keep database changes idempotent and include a migration path for existing installs.
- Never commit secrets, SQLite databases, session material or onion private keys.
- Add clear setup and rollback notes for changes that affect deployment.
- Keep features oriented toward lawful community discussion and defensive learning.

Before opening a pull request, run the application locally, test registration/login, thread creation/replies, private messages and the affected admin paths.
