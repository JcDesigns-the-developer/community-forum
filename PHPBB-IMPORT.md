# Import phpBB 3.3.20

This branch prepares the repository for the official phpBB 3.3.20 release package.

## Import the release package

1. Clone this branch:
   ```powershell
   git clone --branch phpbb-3.3.20-import https://github.com/JcDesigns-the-developer/community-forum.git
   cd community-forum
   ```
2. Run the importer from the repository root:
   ```powershell
   .\scripts\import-phpbb.ps1
   ```

The script downloads the official phpBB 3.3.20 ZIP, verifies its published SHA-256, creates a ZIP backup of the current project beside the clone, and then replaces the working files while preserving `.git`. It refuses to run with uncommitted changes unless `-SkipGitCleanCheck` is supplied.

After import, inspect the changes and commit/push them:

```powershell
git add -A
git commit -m "Replace forum starter with phpBB 3.3.20"
git push origin phpbb-3.3.20-import
```

## Installation requirements

phpBB is a PHP application, not a static HTML site or Node.js app. Host it on a PHP-capable server with a supported database (for example MariaDB/MySQL or PostgreSQL) and the required PHP extensions. Configure the web server document root to the repository root, create the database and database user, then complete the phpBB web installer.

Do not deploy this PHP application to Cloudflare Pages as a static site. Cloudflare can provide DNS/proxy protection in front of a separately hosted PHP server; an onion service must be provided by a Tor daemon on infrastructure you control.

## Important

- This branch contains the import script and instructions, not the phpBB release payload itself.
- The script replaces the existing application files after a verified download and backup.
- Keep database credentials and the generated `config.php` out of public commits.
- Remove the phpBB `install/` directory after installation as instructed by phpBB.
- Review phpBB's official release notes and security advisories before exposing the board.
