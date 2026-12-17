# Asif Shahriar · Résumé

Static résumé for [as-shahriar.github.io](https://as-shahriar.github.io/). Gulp renders the HTML and compiles Sass. GitHub Pages serves the generated files directly from the repository root.

## Preview

Use a current Node.js release (22 or later), npm, and Python 3.

```sh
npm ci
npm run build
python3 -m http.server 8264 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8264/). Run `npm run watch` in a second terminal to rebuild HTML and CSS on changes. Refresh the browser to see updates.

## Edit the résumé

- Update text, work history, skills, projects, and links in `src/resume.json`. Keep the current employer first.
- Edit structure and metadata in `src/index.html`, inline symbols in `src/icons.svg`, and screen and print styles in `assets/style.scss`.
- Edit navigation, theme selection, and email copying in `assets/script.js`. System follows the OS automatically. Light and Dark are optional saved overrides.
- Regenerate the site and downloadable CV after content changes. Install Chromium once per Playwright version.

```sh
npx playwright install chromium --only-shell
npm run pdf
```

Check the PDF for page breaks. Include the generated `index.html`, `assets/style.css`, and `Asif-Shahriar-CV.pdf` with the source changes. The legacy `resume.html` address opens the same PDF.

## Assets

The site serves its assets locally. Replace `assets/profile.jpg` with a square JPEG to update the profile photo and social preview. Employer marks come from [IdeaScale](https://ideascale.com/) and [Astha IT](https://ait.inc/). The mountain illustration was generated for this site. Inter is distributed under the [SIL Open Font License](assets/inter-LICENSE.txt).
