function SortDropdown({ sortOption, setSortOption }) {
  return (
    <select
      value={sortOption}
      onChange={(e) => setSortOption(e.target.value)}
      style={{
        padding: "10px",
        marginLeft: "20px",
        fontSize: "16px",
      }}
    >
      <option value="">Sort By</option>
      <option value="name-asc">First Name (A-Z)</option>
      <option value="name-desc">First Name (Z-A)</option>
      <option value="email">Email</option>
      <option value="department">Department</option>
    </select>
  );
}

export default SortDropdown;