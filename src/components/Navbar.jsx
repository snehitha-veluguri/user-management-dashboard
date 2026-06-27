import "./../styles/navbar.css";

function Navbar({ onAddUser }) {
  return (
    <header className="navbar">
      <div>
        <h1>User Management Dashboard</h1>
        <p>Manage users efficiently</p>
      </div>

      <button className="add-user-btn" onClick={onAddUser}>
        + Add User
      </button>
    </header>
  );
}

export default Navbar;