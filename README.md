# Priyanka Yadav — Art Portfolio

A fast, mobile-first portfolio website for **Priyanka Yadav** — Fine Arts graduate (BFA & MFA, MGKVP Varanasi), painter, art teacher, and makeup & mehndi artist.

Plain HTML, CSS and JavaScript. **No build step, no backend, no dependencies** — it works on GitHub Pages, Vercel, Netlify, or by opening `index.html`.

## Preview locally

```bash
npx serve .          # or: python -m http.server 8000
```

Then open the address shown (e.g. http://localhost:3000). Opening `index.html` directly also works.

## Folder map

| Path | What it is |
| --- | --- |
| `index.html` | Page structure and text (About, Why hire me, Teaching, Journey, etc.) |
| `css/styles.css`, `js/main.js` | Design, animations, interactions |
| `data/site-config.js` | **Phone, WhatsApp, email, Instagram, resume file, testimonials** |
| `data/paintings.js` | **Paintings and mural list** (titles, medium, size, story) |
| `data/beauty.js` | **Makeup & mehndi photo lists** and service cards |
| `assets/makeup/`, `assets/mehndi/` | Drop makeup / mehndi photos here |
| `assets/images/` | Paintings, thumbnails, profile photo, social preview image |
| `assets/docs/` | Resume and painting-portfolio PDFs |

## Add makeup & mehndi photos (the easy way)

1. Copy photos into `assets/makeup/` (makeup) or `assets/mehndi/` (mehndi). JPG, PNG or WEBP, about 1200 px on the long side and under ~400 KB each.
2. Open `data/beauty.js` and add one line per photo:

   ```js
   makeup: [
     { file: "bridal-1.jpg", title: "Bridal makeup", caption: "Red & gold bridal look" },
     { file: "party-1.jpg",  title: "Party makeup" }
   ],
   mehndi: [
     { file: "bridal-mehndi-1.jpg", title: "Bridal mehndi" }
   ]
   ```

3. Save and refresh. The placeholder tiles disappear on their own once a list has photos, and clicking a photo opens the lightbox.

## Add or edit paintings

Put the image in `assets/images/paintings/` (and a ~640 px copy in `assets/images/thumbs/`), then add an entry to `PAINTINGS` in `data/paintings.js` (`file`, `w`, `h`, `category`, `title`, `medium`, `size`). Filters are listed in `PAINTING_FILTERS`. School wall murals live in `MURALS` in the same file.

## Change contact info, Instagram, WhatsApp, testimonials

Everything is in `data/site-config.js`:

- `phone`, `whatsapp` (digits only, with country code, e.g. `918546064637`), `email`, `address`
- `instagram`: her profile URL, e.g. `"https://www.instagram.com/her_handle/"`. Use `""` to hide all Instagram links.
- `testimonials`: the **"What people say"** cards. It ships with two **draft** quotes (a parent and a makeup/mehndi client, attributed by role only) plus a resume-based statement card. Confirm them with the real people or replace them with their own words, e.g.:

  ```js
  testimonials: [
    { quote: "Their own words.", who: "Name or role", role: "Art class" },
    { label: "Teaching", title: "Statement card", text: "No quote needed." }
  ],
  ```

  If the list is empty, the section falls back to **"What I bring"** (the `highlights` cards).
- `resume`: to update the resume, replace `assets/docs/Priyanka_Yadav_Resume.pdf` (keep the same name or change the path).

The contact form has no server: it opens WhatsApp (or the email app) with the message pre-filled.

## SEO

The page title, description, Open Graph tags and JSON-LD are in the `<head>` of `index.html`. The canonical / social URLs assume
`https://dveersingh000.github.io/priyanka-yadav-art-portfolio/` — **search for that URL in `index.html` and replace it** if you deploy somewhere else (e.g. a custom domain).

## Deploy (free)

**GitHub Pages (automatic):** `.github/workflows/pages.yml` deploys the site on every push to `main`. One-time setup: repo → *Settings → Pages → Build and deployment → Source: **GitHub Actions***. The site appears at `https://dveersingh000.github.io/priyanka-yadav-art-portfolio/`. All asset paths are relative, so it works under that sub-path.

**Vercel:** *Add New → Project →* import the repo → Framework preset **Other** → leave build command empty and output directory as the root → Deploy.

## Notes

- Respects `prefers-reduced-motion`; the custom cursor only appears on devices with a mouse.
- Placeholder text written on her behalf (why-hire cards, class ideas, service descriptions) can be edited freely in `index.html` and `data/beauty.js`.
