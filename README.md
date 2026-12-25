# Chaimaa El Hariry: Portfolio

A static site written in HTML, CSS and vanilla JavaScript, built with Vite. It uses no React or TypeScript.

## Run it
Requires Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # local development, open the address it prints
    npm run build     # production files in dist/
    npm run preview   # serve the production build

Use these commands rather than double-clicking index.html: browsers block JavaScript modules opened that way.

## Edit it
| What | Where |
|---|---|
| Text, links, project illustrations | `index.html` |
| Colours, layout, typography | `src/styles.css` (colour variables are in `:root`) |
| Animations, intro, navigation | `src/main.js` (some animations are also in the CSS) |
| Portrait and MRI images | `src/assets/images/` |
| Fonts and their licences | `src/assets/fonts/` |

The SmartBite, Drahmi and SmartLine visuals are HTML, CSS and SVG inside `index.html`, not image files.

## Publish on GitHub Pages
1. Create a repository on GitHub.
2. In this folder:

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git

3. In the repository, open Settings > Pages and set Source to **GitHub Actions**.
4. Run `git push -u origin main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

`.github` and `.gitignore` are hidden on some systems. Upload with git so that they are included.

## Credits and notes
- MRI images are derived from the MRHead sample scan distributed with 3D Slicer. Noise and filtering were reproduced for this website; they are not the original project outputs or clinical results.
- Prices, budget figures and store names in the project visuals are invented examples.
