# BackdoorForums — HTML preview

This branch is a phone-friendly, static HTML/CSS/JavaScript port of the existing community-forum prototype.

## View it

Open the repository's GitHub Pages URL after enabling Pages for this branch:
- Repository → Settings → Pages
- Build and deployment → Deploy from a branch
- Branch: `backdoorforums-html`
- Folder: `/ (root)`

The site entry point is `index.html`. No build step is required.

## Included browser-side features

- Forum categories and sections
- Thread creation and replies
- Member registration, sign-in and sign-out
- Member profiles and editable bios
- Search across thread titles and post content
- Bookmarks and reactions
- Local private-message conversations
- Post reporting and local moderator dashboard (resolve reports, ban/unban demo users, lock/unlock or delete threads)
- Edit/delete own posts
- Responsive mobile navigation and layout

## Important limitation

This is a static demonstration. It has no server, shared database, real sessions, secure password storage, or real multi-user messaging. Data is stored in the current browser's localStorage and is not shared with other visitors. The demo password field is only for testing; never reuse a real password. Reports are local demo records, not sent to moderators. The first account created in a fresh browser gets the local demo moderator role; this is not a secure or real administrator account.

For a public live forum, use the phpBB/PHP/MariaDB branch or connect this frontend to a properly secured backend. Do not treat browser-side checks as authorization.
