# Insightly Spend — privacy policy site

Static **React (Vite)** site for the [Insightly Spend](https://github.com/michaelsam94/InsightlySpendWeb) Android app: hosts a **privacy policy** URL for **Google Play** and can be deployed on **Netlify**.

## Before you publish

1. Support / privacy contact is **`michaelsam00@yahoo.com`** (`CONTACT_EMAIL` in `src/PrivacyPolicy.tsx`).
2. Update the “Last updated” date in `src/App.tsx` when you change the policy.
3. Keep this text aligned with your Play Console **Data safety** and **App content** answers.

## Local

```bash
cd InsightlySpendWeb
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output: `dist/`.

## Push to GitHub

From this folder (or your chosen repo root):

```bash
git init
git add .
git commit -m "Add Insightly Spend privacy policy site"
git branch -M main
git remote add origin https://github.com/michaelsam94/InsightlySpendWeb.git
git push -u origin main
```

If the GitHub repo already exists empty, the push creates the default branch.

## Netlify

1. **Add new site** → **Import from Git** → select `michaelsam94/InsightlySpendWeb`.
2. Build: `npm run build`, directory: `dist` (or rely on `netlify.toml` in the repo root).
3. After deploy, use the site URL in Play Console: **App content → Privacy policy**.

Optional: add a custom domain under **Domain management**.

## License

The policy text is for your product; set license as you prefer for the site code.
