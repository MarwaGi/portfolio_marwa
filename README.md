# Marwa Mefteh — Personal Portfolio

A premium personal portfolio website built with React, Vite, Tailwind CSS v4 and Framer Motion.

**Live site:** `https://<your-github-username>.github.io/marwa-portfolio/`

---

## Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Framer Motion** — animations
- **Lucide React** — icons
- **EmailJS** — contact form (optional)

---

## Local Development

### 1. Install dependencies
```bash
npm install
```

### 2. Run the dev server
```bash
npm run dev
```
Open [http://localhost:5173/marwa-portfolio/](http://localhost:5173/marwa-portfolio/)

---

## Production Build

```bash
npm run build
```
Output goes to the `dist/` folder. Preview locally with:
```bash
npm run preview
```

---

## Deploy to GitHub Pages (Free)

### Step 1 — Create a GitHub repository
Create a new repo named **`marwa-portfolio`** on GitHub.

### Step 2 — Push your code
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/<your-username>/marwa-portfolio.git
git branch -M main
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Go to your repository on GitHub.
2. Click **Settings** → **Pages**.
3. Under **Source**, select **GitHub Actions**.
4. The workflow at `.github/workflows/deploy.yml` will run automatically on every push to `main`.

### Step 4 — Access your site
After the workflow completes (about 2 minutes), your portfolio is live at:
```
https://<your-github-username>.github.io/marwa-portfolio/
```

---

## Configure the Contact Form (Optional)

The contact form uses a **mailto fallback** by default. To enable EmailJS:

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Create a service and an email template.
3. Open `src/sections/Contact.jsx` and replace:
```js
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'
```
with your actual EmailJS credentials.

---

## Update Personal Links

Open `src/data/portfolio.js` and update:

```js
linkedin: 'https://www.linkedin.com/in/YOUR_HANDLE',
github:   'https://github.com/YOUR_USERNAME',
email:    'your.email@example.com',
```

Also update `vite.config.js` and `index.html` if you rename the repository.

---

## Project Structure

```
marwa-portfolio/
├── public/
│   ├── images/
│   │   ├── marwa.png          ← portrait photo
│   │   └── business-card.png  ← business card reference
│   ├── Marwa_CV_DPC.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── BackToTop.jsx
│   │   └── SectionLabel.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolio.js       ← all CV content lives here
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .github/workflows/deploy.yml
├── index.html
├── vite.config.js
└── package.json
```
