function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function StudentList({ students, hasAny, onEdit, onDelete }) {
  if (!hasAny) return <p className="empty">No students yet. Use the form to register the first one.</p>;
  if (students.length === 0) return <p className="empty">No students match your search or filter.</p>;

  return (
    <ul className="list">
      {students.map((s) => (
        <li key={s.id} className="card">
          <div className="avatar" aria-hidden="true">{initials(s.name)}</div>
          <div className="info">
            <strong>{s.name}</strong>
            <span>{s.studentId} · {s.course}{s.year ? ` · Year ${s.year}` : ""}</span>
            <span>{s.email}</span>
            <span>{s.phone}</span>
          </div>
          <div className="actions">
            <button className="btn" onClick={() => onEdit(s)}>Edit</button>
            <button className="btn danger" onClick={() => onDelete(s.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
