# BackdoorForums

A phpBB-powered community for security research, development, CTFs, home labs, and privacy.

**Current target:** phpBB 3.3.20  
**Custom style:** BackdoorForums (prosilver child style)  
**Maintainer:** JcDesigns

## Quick start

See [BACKDOORFORUMS-SETUP.md](BACKDOORFORUMS-SETUP.md) for the phpBB import, Docker setup, board categories, and deployment checklist.

The phpBB release payload is intentionally not copied into this overlay commit. Import the official verified release using `scripts/import-phpbb.ps1` before starting the stack.

## Design approach

Keep phpBB core upstream. BackdoorForums-specific presentation belongs in its child style; board configuration belongs in the ACP. This keeps upgrades safer and avoids patching core files.

## License

phpBB is distributed under GPL-2.0. The BackdoorForums-specific files in this repository are provided under the MIT License unless a file states otherwise.
