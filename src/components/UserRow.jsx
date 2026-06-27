import { FaEdit, FaTrash } from "react-icons/fa";
function UserRow({ user, onEdit, onDelete }) {
  const names = user.name.split(" ");

  const firstName = names[0];

  const lastName = names.slice(1).join(" ");

  return (
    <tr>
      <td style={styles.cell}>{user.id}</td>

      <td style={styles.cell}>{firstName}</td>

      <td style={styles.cell}>{lastName}</td>

      <td style={styles.cell}>{user.email}</td>

      <td style={styles.cell}>{user.company.name}</td>

      <td style={styles.cell}>
     <button
  className="edit-btn"
  onClick={() => onEdit(user)}
>
  <FaEdit style={{ marginRight: "5px" }} />
  Edit
</button>

<button
  className="delete-btn"
  onClick={() => onDelete(user.id)}
>
  <FaTrash style={{ marginRight: "5px" }} />
  Delete
</button>
      </td>
    </tr>
  );
}

const styles = {
  cell: {
    padding: "15px",
    borderBottom: "1px solid #eee",
  },

  edit: {
    background: "#10b981",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "8px",
  },

  delete: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default UserRow;