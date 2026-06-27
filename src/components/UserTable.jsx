import UserRow from "./UserRow";

function UserTable({ users = [], onEdit, onDelete }) {
  return (
    <div
      style={{
        overflowX: "auto",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginTop: "20px",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#2563eb",
              color: "#fff",
            }}
          >
            <th style={styles.head}>ID</th>
            <th style={styles.head}>First Name</th>
            <th style={styles.head}>Last Name</th>
            <th style={styles.head}>Email</th>
            <th style={styles.head}>Department</th>
            <th style={styles.head}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                style={{
                  textAlign: "center",
                  padding: "20px",
                }}
              >
               No users match your search.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  head: {
    padding: "15px",
    textAlign: "left",
  },
};

export default UserTable;