# unihsy.github.io

Personal academic website of **Shihao Yang (杨世豪)** (`https://unihsy.github.io`), built with clean, dependency-free multi-page HTML/CSS (`al-folio` / minimal academic style):

- `index.html` — About, News, Selected Research, Education
- `publications.html` — Full bibliography with inline `[Abs]` / `[Bib]` drawers
- `projects.html` — Open-source frameworks & research systems
- `blog.html` & `posts/*.html` — Technical notes with KaTeX math

## Deploy to GitHub Pages

```bash
cd "/Users/a/Documents/Unihsy_2026/个人主页"
git add . && git commit -m "Initial academic website"
git remote add origin https://github.com/unihsy/unihsy.github.io.git
git push -u origin main
```

In GitHub repository **Settings → Pages**, choose `Deploy from a branch` → `main` / `/ (root)`.
