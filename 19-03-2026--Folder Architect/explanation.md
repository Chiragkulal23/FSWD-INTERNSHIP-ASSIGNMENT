# Folder Architecture

As our web apps grow, organizing our files properly becomes critical.

## 1. Typical Folder Structure for Web Apps
```text
/my-project
├── /public             --> Static assets like images, favicon, icons
├── /src                --> Core source code
│   ├── /components     --> Reusable UI pieces (Buttons, Cards, Modals)
│   ├── /pages          --> Individual views/screens (Home, About, Contact)
│   ├── /styles         --> CSS/SCSS files
│   ├── /utils          --> Helper functions and formatting logic
│   └── App.js          --> The main starting point of the UI
├── package.json        --> List of dependencies & scripts (Node.js/NPM)
└── README.md           --> Documentation for developers
```

## 2. Why Organization Matters
- **Maintainability:** When you return to a project after 3 months, you know exactly where a specific button lives.
- **Collaboration:** Other developers expect certain standards (like separating logic into `/utils` and UI into `/components`).
- **Debugging:** If a style breaks on the "Home" page, you instantly know to check `/pages/Home` or `/styles`.

## 3. How Data is Retrieved
Usually, data isn't hardcoded in our UI.
1. The UI component mounts.
2. It calls a function from a `/services` or `/api` folder.
3. The function uses `fetch()` or `axios` to grab data from a real database server.
4. The data flows back into the UI component to be displayed.
