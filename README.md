# Embassy of the Philippines — Warsaw (Sample Site)

> **Unofficial sample website for demonstration purposes only.** Not affiliated
> with any government agency.

A simple static website styled after an embassy page, with a community
registration form (Name, Phone #, Email, City, Industry, Company, Position,
Affiliation Group — **all fields optional**). Submissions are saved to
**Supabase**, where the site owner can view them.

## How it works

- The site is fully static (HTML/CSS/JS) — hostable on GitHub Pages.
- The form POSTs directly to the Supabase REST API using the project's
  **publishable key**, which is safe to expose in client-side code.
- **Row Level Security** on the `embassy_submissions` table only allows
  anonymous *inserts* — visitors can never read, change, or delete entries.

## Viewing submissions

Open the Supabase dashboard → **Table Editor** → `embassy_submissions`.
Only you (the project owner) can see the data.

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Public page with the registration form |
| `styles.css` | Styling (Philippine flag palette) |
| `script.js` | Submits form entries to Supabase |

## Local preview

```bash
# any static file server works, e.g.:
npx serve .
```

Submissions work locally too, since the form talks directly to Supabase.
