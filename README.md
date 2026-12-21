# Amir Mohammed — Portfolio

A Next.js portfolio exported as a static site for **Hostinger shared hosting**.
The contact form runs on a small PHP script, which Hostinger supports out of the box.

## Work on it locally

```bash
npm install
npm run dev      # http://localhost:3005
```

In `npm run dev` the contact form can't send (there's no PHP locally), so it shows an
"email me directly" link instead. It sends for real once it's on Hostinger.

## Where things live

- `lib/content.js`: all text, projects, experience, stack, and your CV link. Edit this to update the site.
- `lib/images.js` + `assets/`: screenshots. Add a PNG to `assets/`, export it here, then use it in `content.js`.
- `components/sections/`: one file per page section.
- `components/BusMockup.js`: the redrawn Bus Management dashboard.
- `app/globals.css`: all styles and the blue-black / light theme colours (top of the file).
- `public/contact.php`: emails the contact form to you.
- `public/.htaccess`: HTTPS redirect, caching and 404 page on Hostinger.

## Deploy to Hostinger

1. **Build:** run `npm run build`. This creates an `out/` folder with the whole site.
2. **Zip it:** select everything *inside* `out/` (not the folder itself), including
   the hidden `.htaccess` files, and compress it to `site.zip`.
3. **Upload:** in hPanel, go to Websites → your site → File Manager → `public_html`.
   Delete the default files there, upload `site.zip`, then right-click it → **Extract**,
   and delete the zip.
4. **SSL:** in hPanel → Security → SSL, install the free certificate so HTTPS works.

To update the site later, repeat steps 1–3.

## Contact form (one-time setup)

The form sends through your Hostinger mailbox over SMTP.

1. In hPanel → **Emails**, create a mailbox on your domain, e.g. `contact@easywebsofts.com`,
   and note its password.
2. In File Manager → `public_html`, create a file named `contact-config.php` with:
   ```php
   <?php
   return [
       'smtp_user' => 'contact@easywebsofts.com',
       'smtp_pass' => 'the-mailbox-password',
       'to_email'  => 'Amir2mohammed12@gmail.com',
   ];
   ```
   (Or copy `contact-config.example.php` to `public/contact-config.php` locally so every
   build includes it. Git ignores that file, and `.htaccess` blocks it from the web.)
3. Open `https://your-site/contact.php?check`. It should say
   `"smtp_login": "OK: the form can send email"`. If not, it says what's wrong.
4. Send yourself a test message from the form. If it lands in spam, mark it "Not spam".

Recruiters' messages arrive with their address as Reply-To, so you can just hit Reply.

## Updating your CV (no rebuild needed)

All "Download CV" buttons point to `/cv/Amir-Mohammed-CV.pdf`.

- **On Hostinger:** File Manager → `public_html/cv/` → upload your new PDF with
  exactly that name and overwrite the old one. It's live immediately.
- **In the project:** you can also keep a copy at `public/cv/Amir-Mohammed-CV.pdf`
  so it's included in every build.

Prefer Google Drive? Paste its link into `cvUrl` in `lib/content.js` and rebuild once.

## Optional screenshot

Save the Audit Application screenshot as `public/assets/pp-audit-app.png` and it
replaces that card's illustration on the next build.
