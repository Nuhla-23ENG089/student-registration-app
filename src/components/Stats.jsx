export default function Stats({ students }) {
  const byCourse = students.reduce((acc, s) => {
    acc[s.course] = (acc[s.course] || 0) + 1;
    return acc;
  }, {});
  const entries = Object.entries(byCourse).sort((a, b) => b[1] - a[1]);
  const top = entries[0];

  return (
    <div className="stats">
      <div className="stat">
        <span className="num">{students.length}</span>
        <span>Total students</span>
      </div>
      <div className="stat">
        <span className="num">{entries.length}</span>
        <span>Courses</span>
      </div>
      <div className="stat wide">
        <span className="num small">{top ? top[0] : "None yet"}</span>
        <span>{top ? `Largest course (${top[1]})` : "Largest course"}</span>
      </div>
    </div>
  );
}
