# S. Dhivyaharini: Portfolio

React + Vite portfolio, ready for Vercel. All content lives in one file: `src/data/portfolio.js`.

## Run locally
Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Open in VS Code
1. Unzip the project folder.
2. In VS Code: File > Open Folder, choose the folder.
3. Open the terminal (Ctrl + `) and run `npm install`, then `npm run dev`.

## Edit your content (all in `src/data/portfolio.js`)
- Name, role, tagline, intro, email: `profile`
- LinkedIn / GitHub: `socials` (an empty string hides that icon; add your GitHub URL there)
- About paragraphs and facts: `about`
- Skills: `skills` (add a name to an `items` list)
- Interests: `interests`
- Projects: `projects`. Fill `tech`, `features`, `github`, `demo`, `image` when you have them.
- Certificates and achievements: `certificates`. Licenses: `licenses`.

Colours and fonts: the `:root` block at the top of `src/styles/global.css`.

## Replace your photo
Put the new image in `public/assets/images/` as `profile.webp` (and `profile.jpg` as a fallback), same file names. Portrait 4:5 works best. Squoosh.app converts to WebP.

## Update your resume
1. Replace `public/assets/Resume_Dhivyaharini.pdf` with the new PDF (keep the name).
2. The preview images `public/assets/images/resume-1.webp`, `resume-2.webp` are page images of the PDF. Export each page as an image, save as WebP with the same names. If the page count changes, edit `resumePreviews` in `portfolio.js`.

## Add a certificate
1. Save the image in `public/assets/certificates/`, e.g. `python-course.webp`.
2. Add an entry to `certificates` in `portfolio.js`:
```js
{ title: 'Course name', issuer: 'Organization', kind: 'Certificate', date: 'Mar 2026',
  detail: '', image: '/assets/certificates/python-course.webp', link: 'https://credential-url' }
```
Add project screenshots the same way in `public/assets/projects/`.

## Contact form
Create an EmailJS account and configure an email service and contact template.
Copy `.env.example` to `.env`, then set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.
Use the template variables `from_name`, `from_email`, `reply_to`, `subject`, `message`, and `to_email`.
For Vercel deployment, add the same variables in Project Settings > Environment Variables, then redeploy.

## Deploy to Vercel
**Option A: GitHub (recommended)**
1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New > Project, import the repository.
3. Vercel detects Vite. Build command `npm run build`, output `dist`. Click Deploy.
4. Every later `git push` redeploys automatically.

**Option B: Vercel CLI**
```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```
`vercel.json` already contains the build settings, asset caching and routing.

## Structure
```
public/assets/   photo, resume PDF, certificates, project images
src/components/  one component per section
src/data/        portfolio.js (all content)
src/hooks/       scroll helpers
src/styles/      global.css
```
