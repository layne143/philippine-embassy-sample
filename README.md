# Embassy of the Philippines — Warsaw (Sample Site)

> **Unofficial sample website for demonstration purposes only.** Not affiliated
> with any government agency.

A simple static website styled after an embassy page, with:

- a **community registration form** (First Name, Last Name, Phone #, Email,
  City, Industry, Company, Position, Affiliation Group — **all fields
  optional**), and
- a **directory search page** (`search.html`) — type what you are searching
  for and tick which columns to display. First Name and Last Name are always
  shown.

Submissions are saved to **Supabase**.

## How it works

- The site is fully static (HTML/CSS/JS) — hostable on GitHub Pages.
- The form POSTs directly to the Supabase REST API using the project's
  **publishable key**, which is safe to expose in client-side code.
- The search page loads the directory from the same table and filters it in
  the browser — every search word must match at least one column of a record.
- The `embassy_submissions` table allows anonymous *insert* and *select* only
  — visitors can never change or delete entries.

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Public page with the registration form |
| `search.html` | Directory search with column toggle checkboxes |
| `styles.css` | Styling (Philippine flag palette) |
| `script.js` | Submits form entries to Supabase |
| `search.js` | Loads, filters, and renders directory records |

## Managing data

Open the Supabase dashboard → **Table Editor** → `embassy_submissions` to
edit or delete entries.

## Local preview

```bash
# any static file server works, e.g.:
npx serve .
```

Submissions and search work locally too, since the pages talk directly to
Supabase.
