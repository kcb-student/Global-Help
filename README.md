Global Help — Professional diagram platform

This project is a Vite + React scaffold with Tailwind.

Included:
- Clean modern UI inspired by modern sites (hero, cards, search, country curriculum pages)
- Subjects are intended to be mapped as subdomains (e.g. math.globalhelp.yourdomain.com)
- Example countries included: USA, UK, Brazil (placeholders)

How to run locally:
1. npm install
2. npm run dev

Deploy to Netlify:
- Build: npm run build
- Drag the project folder to https://app.netlify.com/drop or connect repository.
- To map subdomains (recommended): configure DNS CNAME records for each subject subdomain to your Netlify site and add domain mapping in Netlify settings.

Note: This package includes placeholder diagram previews and a global country list. Fill the /assets folder with actual SVG/PNG/PDF diagrams organized by `/subject/{subject}/country/{country}/` for production.
