// Filter.jsx
export default function Filter({ setTitleFilter, setRateFilter }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <input
  type="text"
  placeholder="Search by title"
  onChange={(e) => setTitleFilter(e.target.value)}
/>

<input
  type="number"
  placeholder="Filter by rating"
  onChange={(e) => setRateFilter(Number(e.target.value))}
/>

    </div>
  );
}
