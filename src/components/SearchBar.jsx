function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <input
      type="text"
      placeholder="Search by Name, Email or Department..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{
        width: "300px",
        padding: "10px",
        marginBottom: "20px",
        fontSize: "16px",
      }}
    />
  );
}

export default SearchBar;