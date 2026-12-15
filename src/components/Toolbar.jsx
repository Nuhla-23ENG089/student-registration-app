export default function Toolbar({ sortBy, onSort, courseFilter, onFilter, courses, onExport, onClear }) {
  return (
    <div className="toolbar">
      <label>
        Sort
        <select value={sortBy} onChange={(e) => onSort(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="name">Name (A to Z)</option>
          <option value="id">Student ID</option>
        </select>
      </label>
      <label>
        Course
        <select value={courseFilter} onChange={(e) => onFilter(e.target.value)}>
          <option value="all">All courses</option>
          {courses.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>
      <div className="actions">
        <button className="btn" onClick={onExport}>Export CSV</button>
        <button className="btn danger" onClick={onClear}>Clear all</button>
      </div>
    </div>
  );
}
