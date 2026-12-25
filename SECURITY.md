# Security policy

## Reporting a vulnerability

Do not post exploitable details in public issues. Contact the repository maintainer privately through the contact method listed on the maintainer's GitHub profile. Include the affected version, impact, reproduction steps and any suggested mitigation.

## Deployment checklist

- Set unique, long values for ADMIN_PASSWORD and any deployment secrets.
- Keep the app bound to loopback behind Tor or a hardened reverse proxy.
- Restrict file permissions on the database, environment file and Tor service directory.
- Keep dependencies patched and review dependency audit output.
- Back up the database and verify restoration.
- Configure log rotation and avoid logging passwords, session tokens or message contents.
- Add a deployment-tested CSRF defense before enabling any cross-origin embedding or alternate front end.
- Apply request, connection and storage limits at the reverse proxy and host firewall.
- Keep admin access limited to trusted operators and promptly revoke compromised accounts.
- Have a documented process for abuse reports and valid legal requests.

## Scope

The project is intended for lawful discussion, defensive security research, authorized labs and general technology communities. It must not be configured or marketed as infrastructure for credential theft, stolen-data sales, malware distribution or unauthorized access.
