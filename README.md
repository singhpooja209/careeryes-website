# CareerYes website

A plain HTML, CSS and JavaScript site, with a small Cloudflare Worker that saves booking requests in a database.

| File | What it holds |
| --- | --- |
| `public/config.js` | Services, prices and contact details |
| `public/content.js` | Interview questions, lessons and guides |
| `public/index.html` | The pages and their wording |
| `public/style.css` | Colours, fonts and layout |
| `public/app.js` | How the tools and the booking form work |
| `public/admin.html`, `admin.js`, `admin.css` | The admin page, at `/admin` |
| `public/photos/`, `public/logo.png` | Pictures |
| `server/index.js` | Saves bookings and checks the admin password |
| `wrangler.jsonc` | Cloudflare settings |

Opening `public/index.html` in a browser shows the site, but sending a booking and the admin page need the server.

## Try it on your computer

1. Install [Node.js](https://nodejs.org), then run `npm install` in this folder.
2. Create a file named `.dev.vars` containing `ADMIN_PASSWORD="any-12-or-more-characters"`. Git ignores this file.
3. Run `npm run dev` and open the address it prints. The admin page is at `/admin`.

Bookings made this way stay on your computer.

## Put it online

1. In the [Cloudflare dashboard](https://dash.cloudflare.com), create a Worker by importing this repository. Keep the name `careeryes-website` and the suggested settings. The database is created on the first deploy.
2. In the Worker's settings, under variables and secrets, add a **Secret** named `ADMIN_PASSWORD` with at least 12 characters. Use one you use nowhere else.

Changing the password signs every admin out. This repository is public, so never put the password in a file here.

Photographs by Karolina Grabowska, [Kaboompics](https://kaboompics.com).
