# Student Registration & Management App

A responsive React application for registering, viewing, searching, editing and deleting student records, with form validation and live statistics.

**Live demo:** https://nuhla-23eng089.github.io/student-registration-app/

Built as the Week 2 project of the Codomax Digital Solutions internship.


## Features

**Core**
- Registration form with validation: name, student ID, email, phone, course and year of study
- Duplicate student ID detection
- Student list showing all details, with initials avatars
- Live search by name, ID, email or course
- Edit and delete records, with a confirmation before deleting

**Extras**
- Sort by newest, oldest, name or student ID
- Filter by course
- Stats bar: total students, number of courses, largest course
- Export all records to CSV
- Light and dark mode, remembered between visits
- Toast messages for save, delete and export actions
- Clear-all with confirmation
- Data saved in the browser (localStorage)

## Tech Stack

- React 18 (components, props, state, hooks)
- Vite
- Plain CSS with custom properties for theming
- Deployed on GitHub Pages

## Run Locally

```bash
git clone https://github.com/Nuhla-23ENG089/student-registration-app.git
cd student-registration-app
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Deploy

```bash
npm run deploy
```

This builds the app and publishes the `dist` folder to the `gh-pages` branch.

## Project Structure

```
src/
├── App.jsx                  # State and logic: add, edit, delete, search, filter, sort
├── App.css                  # Styles and light/dark theme variables
├── main.jsx                 # Entry point
└── components/
    ├── StudentForm.jsx      # Registration/edit form and validation
    ├── StudentList.jsx      # Student cards
    ├── SearchBar.jsx        # Search input
    ├── Toolbar.jsx          # Sort, filter, export, clear all
    ├── Stats.jsx            # Summary cards
    └── Toast.jsx            # Feedback messages
```

## Design Decisions

- **State lifted to `App`:** one source of truth, passed to children as props, with callbacks for changes.
- **Derived data:** the visible list is computed as search, then filter, then sort, so the original data is never modified.
- **Keyed form:** the form remounts with a `key` when switching between add and edit, so fields always start with the right values.
- **Theming with CSS variables:** switching themes only changes one attribute on the page.

## Author

**Nuhla**, Computer Engineering student
GitHub: [Nuhla-23ENG089](https://github.com/Nuhla-23ENG089)