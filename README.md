# Ghina Alotaibi — Portfolio

Personal portfolio of Ghina Alotaibi, software and game developer in Riyadh.
Bilingual (Arabic / English), hand-built with HTML, CSS and JavaScript. No build step and no dependencies.

Open `Profile/index.html` to view it.

## Structure
- `Profile/index.html`: page shell and sections
- `Profile/content.js`: **all text and data** (experience, projects, skills, certificates) in Arabic and English. Edit here to update the site.
- `Profile/script.js`: rendering and interactions (hero 3D core, project dialog, filters, cursor, reveals)
- `Profile/styles.css`: design tokens and layout
- `Profile/assets/`: real screenshots of the games and websites
- `Profile/CV-Ghina-Alotaibi-EN.pdf`: CV (English), linked from the hero and contact sections
- `DESIGN.md`: the design system: colours, type, layout, motion rules

## Adding a project
Add an object to `projects` in `content.js` (copy an existing one), put its screenshot in `Profile/assets/`, and set `featured: true` if it should get a large card.
