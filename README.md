# Vikas Gayri — Portfolio

A premium, dark, fully animated developer portfolio built with React, TypeScript,
Tailwind CSS, and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Folder structure

```
src/
 ├── components/    reusable UI pieces (navbar, cursor, cards, buttons, forms...)
 ├── sections/      one file per page section (Hero, About, Skills, Projects...)
 ├── data/          your content — edit these files to update the site
 ├── hooks/         small reusable React hooks
 ├── App.tsx        assembles all sections
 └── main.tsx       entry point
```

## How to customize

**Profile info, resume path, social links** → `src/data/profile.ts`
Update your email, resume file path, and rotating hero roles here.

**Social links (GitHub, LinkedIn, Instagram, email)** → also in `src/data/profile.ts`,
inside the `socials` object. Replace every `TODO` placeholder with your real links.

**Skills** → `src/data/skills.ts`
Add, remove, or re-categorize skills — the Skills section and the "Currently Learning"
marquee both read from this file automatically.

**Projects** → `src/data/projects.ts`
Copy an existing project object to add a new one. Each project needs a category
(`Frontend`, `Full Stack`, `Backend`, or `Other`) so it shows up correctly in the
filters, plus a features list and tech list for the details modal.

**Education** → `src/sections/Education.tsx`
Edit the `timeline` array near the top of the file with your actual college/university
name and years.

## Profile photo

Drop your photo into `src/assets/` (create the folder), then in
`src/sections/About.tsx` replace the placeholder circle in the "About" card with an
`<img src={...} />` tag pointing at your imported image.

## Resume

Place your resume PDF at:

```
public/resume/Vikas-Gayri-Resume.pdf
```

This matches the path already set in `src/data/profile.ts` (`resumePath`), so the
"Download Resume" button will work as soon as the file is there.

## Contact form

The form currently shows a "Message sent" confirmation on submit but doesn't send
anywhere yet — there's a `TODO` in `src/sections/Contact.tsx` where you can wire it
up to a service like Formspree, EmailJS, or your own backend.

## Notes

- Custom cursor and hover-tilt effects are automatically disabled on touch devices.
- All animations respect `prefers-reduced-motion`.
- This project was built and syntax-checked in a sandboxed environment without
  network/registry access, so `npm install` has not been run end-to-end here —
  run it locally to pull the dependencies and start the dev server.
# Portfolio
