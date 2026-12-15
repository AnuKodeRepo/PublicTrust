Markdown
# PublicTrust

**PublicTrust** is a neighborhood issue-reporting web app built with React, React Router, and CSS. It gives residents an easy way to report everyday community hazards—like potholes, broken streetlights, or flooded streets—and see what issues have already been logged nearby.

**Live App:** [https://AnuKodeRepo.github.io/PublicTrust](https://AnuKodeRepo.github.io/PublicTrust)

---

## Features

- **View Local Reports:** Browse a clean feed of neighborhood issues showing the title, category, location, date, description, and current status.
- **Filter by Status:** Filter reports by **All**, **Open**, **In Progress**, or **Resolved** without reloading the page.
- **Submit a New Issue:** Log a new hazard using a form with built-in validation to prevent blank or incomplete entries.
- **Saved Automatically (`localStorage`):** Newly added reports are stored in your browser's `localStorage`, so your updates stay saved even after refreshing the browser.
- **Smooth Multi-Page Navigation:** Move between **Home**, **Report Issue**, and **About** seamlessly using React Router.

---

## Tech Stack

- **Frontend:** React (Functional Components & Hooks: `useState`, `useEffect`, `useNavigate`)
- **Routing:** React Router (`BrowserRouter`, `Routes`, `Route`, `Link`)
- **Build Tool:** Vite
- **Styling:** Plain modular CSS (separate stylesheet per component)
- **Storage:** Browser `localStorage`
- **Deployment:** GitHub Pages (`gh-pages`)

---
