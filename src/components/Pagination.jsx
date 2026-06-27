function Pagination({
  currentPage,
  totalPages,
  rowsPerPage,
  nextPage,
  previousPage,
  changeRowsPerPage,
}) {
  return (
    <div
      style={{
        marginTop: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <button
          onClick={previousPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span style={{ margin: "0 15px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      <div>
        Rows:

        <select
          value={rowsPerPage}
          onChange={(e) => changeRowsPerPage(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
      </div>
    </div>
  );
}

export default Pagination;