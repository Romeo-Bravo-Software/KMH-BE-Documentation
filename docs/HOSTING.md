# Hosting Guide for Developer Documentation

This guide explains how to host the developer documentation site.

## Option 1: GitHub Pages (Recommended) ⭐

GitHub Pages is perfect for hosting static HTML documentation. It's free, easy to set up, and automatically provides HTTPS.

### Setup Steps:

#### Method A: Host from `/docs` folder (Easiest)

1. **Ensure your files are in the `developer-docs` folder** (already done ✅)

2. **Rename the folder to `docs`** (GitHub Pages looks for a `docs` folder in root):
   ```bash
   # In your repository root
   mv developer-docs docs
   ```

3. **Commit and push to GitHub:**
   ```bash
   git add docs/
   git commit -m "Add developer documentation"
   git push origin main
   ```

4. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under **Source**, select **Deploy from a branch**
   - Select **Branch: main** and **Folder: /docs**
   - Click **Save**

5. **Access your site:**
   - Your documentation will be available at:
   - `https://[your-username].github.io/[repository-name]/`
   - Example: `https://shivamsharma.github.io/know-my-hotel-BE/`

#### Method B: Host from `gh-pages` branch

1. **Create a new branch:**
   ```bash
   git checkout -b gh-pages
   ```

2. **Move files to root or keep in subfolder:**
   ```bash
   # Option 1: Move to root
   cp -r developer-docs/* .
   
   # Option 2: Keep in subfolder (recommended)
   # Just commit the developer-docs folder as-is
   ```

3. **Commit and push:**
   ```bash
   git add .
   git commit -m "Add documentation site"
   git push origin gh-pages
   ```

4. **Enable GitHub Pages:**
   - Go to **Settings** → **Pages**
   - Select **Source: Deploy from a branch**
   - Select **Branch: gh-pages** and **Folder: / (root)**
   - Click **Save**

### Custom Domain (Optional)

1. Add a `CNAME` file in your `docs` folder:
   ```
   docs.yourdomain.com
   ```

2. Configure DNS with your domain provider:
   - Add a CNAME record pointing to `[username].github.io`

---

## Option 2: Netlify (Alternative)

Netlify offers free hosting with continuous deployment.

### Setup Steps:

1. **Sign up at [netlify.com](https://netlify.com)**

2. **Deploy options:**
   - **Drag & Drop:** Drag the `developer-docs` folder to Netlify dashboard
   - **Git Integration:** Connect your GitHub repo and set build folder to `developer-docs`

3. **Configure build settings:**
   - **Base directory:** `developer-docs`
   - **Publish directory:** `developer-docs` (or leave empty if files are in root)
   - **Build command:** (leave empty for static site)

4. **Your site will be live at:** `https://[random-name].netlify.app`

5. **Custom domain:** Add your domain in Site settings → Domain management

---

## Option 3: Vercel (Alternative)

Vercel is great for static sites with fast CDN.

### Setup Steps:

1. **Sign up at [vercel.com](https://vercel.com)**

2. **Import your GitHub repository**

3. **Configure:**
   - **Root Directory:** `developer-docs`
   - **Framework Preset:** Other (or HTML)

4. **Deploy** - Your site will be live automatically

---

## Option 4: Cloudflare Pages (Alternative)

Free, fast, and easy to use.

### Setup Steps:

1. **Sign up at [pages.cloudflare.com](https://pages.cloudflare.com)**

2. **Connect your GitHub repository**

3. **Build settings:**
   - **Framework preset:** None
   - **Build command:** (leave empty)
   - **Build output directory:** `developer-docs`

4. **Deploy** - Your site will be live

---

## Comparison

| Feature | GitHub Pages | Netlify | Vercel | Cloudflare Pages |
|---------|-------------|---------|--------|------------------|
| **Free** | ✅ | ✅ | ✅ | ✅ |
| **HTTPS** | ✅ | ✅ | ✅ | ✅ |
| **Custom Domain** | ✅ | ✅ | ✅ | ✅ |
| **CDN** | ✅ | ✅ | ✅ | ✅ |
| **Auto Deploy** | ✅ | ✅ | ✅ | ✅ |
| **Ease of Setup** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Best For** | GitHub repos | All projects | All projects | All projects |

---

## Recommendation

**Use GitHub Pages** because:
- ✅ You're already using GitHub
- ✅ Zero configuration needed
- ✅ Free and reliable
- ✅ Automatic HTTPS
- ✅ Easy to update (just push to repo)

---

## Quick Start (GitHub Pages)

1. Rename `developer-docs` to `docs`
2. Push to GitHub
3. Enable Pages in Settings
4. Done! 🎉

---

## Troubleshooting

### GitHub Pages not updating?
- Wait 1-2 minutes for changes to propagate
- Clear browser cache
- Check GitHub Actions tab for build errors

### CSS/JS not loading?
- Ensure paths are relative (not absolute)
- Check that all files are in the same folder
- Verify file names match exactly (case-sensitive)

### 404 errors?
- Make sure `index.html` is in the root of the `docs` folder
- Check that GitHub Pages is pointing to the correct folder

---

## Notes

- GitHub Pages is free for public repositories
- For private repos, you need GitHub Pro/Team
- All options support custom domains
- All options provide automatic HTTPS
- Updates are automatic when you push to the repository

