# Elpidio Márquez · Portfolio

**Live:** [elpidiomarquez.com](https://elpidiomarquez.com/)

My portfolio, built as a small game. You pick a character, walk through four rooms, and every project, case study and job lives inside. All content is in English and Spanish.

![Portfolio start screen](docs/home.png)

## Features

- Game-style navigation with rooms, close-ups and quick views
- Recruiter mode: the whole portfolio on one page, readable in about 30 seconds
- Full case studies with problem, role, architecture diagram and results
- English/Spanish toggle; every string has a Spanish twin
- Contact form that sends email through Web3Forms
- Custom cursor, ambient audio and canvas effects

**Stack:** Next.js (App Router) · React · TypeScript · CSS · Canvas · Web Audio · Web3Forms

## Run locally

```bash
git clone https://github.com/ElpidioG/MyPortfolio.git
cd MyPortfolio
npm install
cp .env.example .env.local   # add your Web3Forms access key
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/          Next.js layout and page
components/   game rooms, modals and shared UI
data/         all site content (profile, projects, case studies), EN + ES
hooks/        cursor and animation hooks
public/       images, resume PDF
archive/      snapshot of the previous version (not served)
```

To change the site's text, edit the files in `data/`; you don't have to touch the components.

## Author

**Elpidio Marquez** · [Portfolio](https://elpidiomarquez.com/) · [LinkedIn](https://www.linkedin.com/in/elpidio-guillermo-marquez-166bb3241/) · [GitHub](https://github.com/ElpidioG)
