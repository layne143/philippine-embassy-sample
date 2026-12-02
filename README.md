# Embassy of the Philippines — Warsaw (Sample Site)

> **Unofficial sample website for demonstration purposes only.** Not affiliated
> with any government agency.

A simple static website styled after an embassy page, with a community
registration form (Name, Phone #, Email, City, Industry, Company, Position,
Affiliation Group — **all fields optional**) and a minimal backend that saves
submissions centrally so the site owner can view them.

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Public page with the registration form |
| `admin.html` | Owner-only page that lists saved submissions |
| `api/submit` | Azure Function — saves one submission to Azure Table Storage |
| `api/submissions` | Azure Function — returns all saved submissions |
| `staticwebapp.config.json` | Protects `admin.html` and the submissions API behind login |

## How it works

- The site is fully static (HTML/CSS/JS). The form POSTs to `/api/submit`.
- When deployed to **Azure Static Web Apps** (free tier), the `api/` folder runs
  as managed Azure Functions, and entries are stored in an **Azure Table
  Storage** table named `submissions`.
- If no backend is configured, the form shows a friendly "service not
  available" message and nothing is saved.

## Configuration

The API needs one application setting on the Static Web App:

| Setting | Value |
|---------|-------|
| `STORAGE_CONNECTION_STRING` | Connection string of an Azure Storage account |

## Viewing submissions

Open `/admin.html` on the deployed site. It is restricted to authenticated
users via `staticwebapp.config.json` (you will be redirected to a GitHub
login). Note: this is sample-level protection — any logged-in user can view
the page unless you tighten the role rules.

## Local preview (static only)

```bash
# any static file server works, e.g.:
npx serve .
```

The form will show "service not available" locally because the API only runs
when deployed (or via the Static Web Apps CLI: `npx @azure/static-web-apps-cli start . --api-location api`).
