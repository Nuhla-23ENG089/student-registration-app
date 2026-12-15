export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search"
      type="search"
      placeholder="Search by name, ID, email or course"
      aria-label="Search students"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
