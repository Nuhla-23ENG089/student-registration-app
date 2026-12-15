# Student Registration & Management App (React)

A responsive React app to register, view, search, edit and delete students, with form validation.

## Features
- Registration form with validation (name, student ID, email, phone, course; duplicate ID check)
- Student list with search (name, ID, email, course)
- Edit and delete records
- Sort (newest, oldest, name, ID) and filter by course
- Stats bar: total students, number of courses, largest course
- Export all students to a CSV file
- Year of study field, initials avatars, toast messages
- Light and dark mode (remembered)
- Clear-all with confirmation
- Data saved in the browser (localStorage)
- Built with React components, props and state (Vite)

## Run locally
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Structure
- `src/App.jsx` – state and logic (add, edit, delete, search)
- `src/components/StudentForm.jsx` – form and validation
- `src/components/StudentList.jsx` – displays students
- `src/components/SearchBar.jsx` – search input
- `src/components/Toolbar.jsx` – sort, filter, export, clear all
- `src/components/Stats.jsx` – summary cards
- `src/components/Toast.jsx` – feedback messages
