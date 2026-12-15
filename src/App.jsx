import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import SearchBar from "./components/SearchBar.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Stats from "./components/Stats.jsx";
import Toast from "./components/Toast.jsx";

const STORAGE_KEY = "students";
const THEME_KEY = "theme";

function loadStudents() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function toCSV(students) {
  const head = ["Name", "Student ID", "Email", "Phone", "Course", "Year"];
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = students.map((s) => [s.name, s.studentId, s.email, s.phone, s.course, s.year || ""].map(esc).join(","));
  return [head.join(","), ...rows].join("\n");
}

export default function App() {
  const [students, setStudents] = useState(loadStudents);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [sortBy, setSortBy] = useState("newest");
  const [courseFilter, setCourseFilter] = useState("all");
  const [toast, setToast] = useState("");
  const [dark, setDark] = useState(() => localStorage.getItem(THEME_KEY) === "dark");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // Apply theme to <html> so CSS variables switch
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  // Auto-hide toast after 2.5s
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const saveStudent = (data) => {
    if (editing) {
      setStudents(students.map((s) => (s.id === editing.id ? { ...s, ...data } : s)));
      setEditing(null);
      setToast("Changes saved");
    } else {
      setStudents([...students, { ...data, id: Date.now() }]);
      setToast("Student registered");
    }
  };

  const deleteStudent = (id) => {
    if (!window.confirm("Delete this student?")) return;
    setStudents(students.filter((s) => s.id !== id));
    if (editing && editing.id === id) setEditing(null);
    setToast("Student deleted");
  };

  const exportCSV = () => {
    if (students.length === 0) return setToast("Nothing to export yet");
    const blob = new Blob([toCSV(students)], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
    URL.revokeObjectURL(url);
    setToast("CSV downloaded");
  };

  const clearAll = () => {
    if (students.length === 0) return;
    if (!window.confirm("Delete ALL students? This cannot be undone.")) return;
    setStudents([]);
    setEditing(null);
    setToast("All students deleted");
  };

  // Pipeline: search -> filter -> sort
  const q = query.trim().toLowerCase();
  const visible = students
    .filter((s) => [s.name, s.studentId, s.email, s.course].some((v) => v.toLowerCase().includes(q)))
    .filter((s) => courseFilter === "all" || s.course === courseFilter)
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "id") return a.studentId.localeCompare(b.studentId, undefined, { numeric: true });
      if (sortBy === "oldest") return a.id - b.id;
      return b.id - a.id; // newest
    });

  const courses = [...new Set(students.map((s) => s.course))].sort();

  return (
    <div className="app">
      <header className="header">
        <h1>Student Registry</h1>
        <button className="btn" onClick={() => setDark(!dark)} aria-pressed={dark}>
          {dark ? "Light mode" : "Dark mode"}
        </button>
      </header>

      <Stats students={students} />

      <main className="layout">
        <section className="panel">
          <h2>{editing ? "Edit student" : "Register a student"}</h2>
          <StudentForm
            key={editing ? editing.id : "new"}
            initial={editing}
            students={students}
            onSave={saveStudent}
            onCancel={() => setEditing(null)}
          />
        </section>

        <section className="panel">
          <h2>Students ({visible.length})</h2>
          <SearchBar value={query} onChange={setQuery} />
          <Toolbar
            sortBy={sortBy}
            onSort={setSortBy}
            courseFilter={courseFilter}
            onFilter={setCourseFilter}
            courses={courses}
            onExport={exportCSV}
            onClear={clearAll}
          />
          <StudentList
            students={visible}
            hasAny={students.length > 0}
            onEdit={setEditing}
            onDelete={deleteStudent}
          />
        </section>
      </main>

      <Toast message={toast} />
    </div>
  );
}
