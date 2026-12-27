# The website

- **A cached page must still be right.** Vercel keeps each page for an hour, so what depends on the month comes from the loader. Read in a component, the current month would differ between the cached HTML and the browser.
- **The data only changes with a deployment**, so a query never goes stale: otherwise each cached page would ask for it again as it opens.
- **The JSON of the products stays on the server**: a page or a component that imports it fails the build.
