# BackdoorForums

BackdoorForums is a phpBB 3.3.20 community build with an original dark child style. The forum engine remains upstream; the visual identity lives in `styles/backdoorforums/`.

## Community sections

Create these categories and forums from the phpBB Administration Control Panel (ACP → Forums → Manage forums):

| Category | Forums |
| --- | --- |
| Start Here | Announcements; Forum Feedback |
| Community | General Discussion; Introductions |
| Security Research | Web Security; Network Security; Reverse Engineering; Linux & Systems |
| Development | Programming; Scripting & Automation; Open Source Projects |
| Practice | CTFs & Wargames; Home Labs; Write-ups |
| Privacy | Privacy & OPSEC; Digital Rights |
| Resources | Tools & References; Books & Learning |

Keep the board open to lawful discussion and authorized research. Do not use it to trade stolen accounts/data, distribute malware, or coordinate unauthorized access.

## Minimal community rules

1. Don't spam.
2. Don't compromise the site or other people's systems.

Apply the rules consistently through phpBB's built-in permissions, reports, warnings, and moderation queue. Do not install hidden access mechanisms or weaken account security.

## Install locally with Docker

1. Import the official phpBB 3.3.20 release into this branch using the repository's `scripts/import-phpbb.ps1` script. The phpBB package is not vendored in this overlay commit.
2. Copy `.env.example` to `.env` and replace both database passwords.
3. Start the stack:

   ```sh
   docker compose up -d --build
   ```

4. Open `http://localhost:8080` and complete the phpBB installer. Database host: `database`; database name/user/password: values from `.env`.
5. In ACP → Customise → Manage styles, install and activate **BackdoorForums**.
6. Create the categories/forums above, configure registration and permissions, then remove the phpBB `install/` directory after installation.
7. Keep `config.php`, `.env`, database dumps, uploaded files, and private logs out of Git.

## Deployment notes

- Use a maintained PHP host with HTTPS, a supported SQL database, scheduled backups, and current phpBB security updates.
- Do not deploy phpBB to a static hosting product such as Cloudflare Pages.
- For an onion address, configure a Tor hidden service on infrastructure you administer and proxy it to the PHP web server. Do not expose the database port publicly.
- Before opening registration, set administrator MFA where available, review group/forum permissions, configure mail delivery, and test account recovery and backups.

## Project structure

- `styles/backdoorforums/style.cfg`: phpBB child-style metadata.
- `styles/backdoorforums/theme/stylesheet.css`: inherits prosilver's stylesheet.
- `styles/backdoorforums/theme/backdoorforums.css`: BackdoorForums visual layer.
- `Dockerfile` and `docker-compose.yml`: local PHP + MariaDB development stack.
