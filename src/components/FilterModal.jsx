import { useState } from "react";

function FilterModal({
  departments,
  selectedDepartment,
  setSelectedDepartment,
  onClose,
}) {
  const [value, setValue] = useState(selectedDepartment);

  const handleApply = () => {
    setSelectedDepartment(value);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Filter Users</h2>

        <div style={{ marginTop: "20px" }}>
          <label>Department</label>

          <select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          >
            <option value="">All Departments</option>

            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="btn-group">
          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="submit-btn"
            onClick={handleApply}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterModal;