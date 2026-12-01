# AFRIGROW Website 2.0

This is the redesigned Next.js website source for AFRIGROW.

## What's included
- Home page
- About page
- For Businesses page with embedded Tally form
- For Consultants page with embedded Tally form
- Contact page with embedded Tally form
- Responsive navigation and footer
- Brand palette: Forest Green `#123D32`, Growth Lime `#A7D948`, Charcoal `#202B28`, Warm Ivory `#F6F5EF`
- Typography: Manrope headings and Inter body text
- Tally forms:
  - Business: https://tally.so/r/Z9apAy
  - Consultant: https://tally.so/r/e5RdGO
  - Contact: https://tally.so/r/xVYe8G

## Deploy through GitHub and Vercel
1. Extract this ZIP on your computer.
2. Open your `afrigrow-website` GitHub repository.
3. Replace the existing project files with the contents of this folder. Keep `package.json` at the repository root.
4. Commit the changes to the `main` branch.
5. Vercel should automatically start a new deployment.
6. Wait for the deployment to complete, then test all pages and embedded forms.

## Important
The form pages embed the Tally forms supplied by the project owner. Test each form after deployment, including a test submission to confirm the Tally-to-Google-Sheets integration is working. Google Sheets connection is configured in Tally, not in this website source.

The website describes AFRIGROW's intended model as being developed. It does not claim that matching or advisory services are already generally available.

## Local preview (optional)
Requires Node.js:
- `npm install`
- `npm run dev`
