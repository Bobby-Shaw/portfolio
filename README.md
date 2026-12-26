# Bobby Shaw | Portfolio

My personal portfolio site, where I show the projects I've built, how they work and what I learned from them.

**Live site:** [www.bobbyshaw.co.uk](https://www.bobbyshaw.co.uk)

![Screenshot of the portfolio homepage](public/portfolio-img.jpg)

## Features

- A page for each project, with a screenshot, features, tech stack and what I learned
- Responsive layout, with a burger menu on smaller screens
- Blog, with posts written in Markdown
- Downloadable CV
- Project and link content stored in JSON, so it can be updated without touching the components

## Built with

- [React](https://react.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vite.dev)
- Hosted on [Vercel](https://vercel.com)

## Running it locally

You'll need [Node.js](https://nodejs.org) 22.13 or later.

```bash
git clone https://github.com/Bobby-Shaw/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site for production into `dist` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```
public/            Images and CV
src/
  components/      Navbar, hero, cards, footer and other UI
  lib/             Post loading and page titles
  posts/           Blog posts, one Markdown file each
  App.jsx          Homepage
  ProjectPage.jsx  Page for a single project
  BlogPage.jsx     List of blog posts
  PostPage.jsx     Page for a single post
  main.jsx         Entry point and routes
  projects.json    Project content
  links.json       Navbar and footer links
  index.css        Theme colours, fonts and shared styles
```

## Adding a project

1. Put a screenshot in `public/`.
2. Add an entry to `src/projects.json`:

```json
{
  "slug": "my-project",
  "projectName": "My Project",
  "summary": "One sentence shown on the project card.",
  "description": "A longer description for the project page.",
  "gitUrl": "https://github.com/Bobby-Shaw/my-project",
  "imgUrl": "/my-project-img.png",
  "features": ["First feature", "Second feature"],
  "techStack": ["React", "CSS"],
  "reflection": "What I learned from building it."
}
```

The card and the page at `/project/my-project` are created from that entry. Each `slug` needs to be unique.

## Adding a blog post

Add a Markdown file to `src/posts/`, starting with these details:

```markdown
---
title: My first post
date: 2027-01-05
summary: One sentence shown on the post card.
---

The post starts here.
```

All three details are needed, and the date must be written as year-month-day. The filename becomes the address, so `my-first-post.md` appears at `/blog/my-first-post`. Images go in `public/blog/`.

## Contact

- [LinkedIn](https://www.linkedin.com/in/bobby-s-shaw/)
- [GitHub](https://github.com/Bobby-Shaw)
