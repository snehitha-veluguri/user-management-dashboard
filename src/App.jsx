import { useMemo, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import "./styles/app.css";
import "./styles/modal.css";

import useUsers from "./hooks/useUsers";
import usePagination from "./hooks/usePagination";

import Navbar from "./components/Navbar";
import Modal from "./components/Modal";
import FilterModal from "./components/FilterModal";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import SearchBar from "./components/SearchBar";
import SortDropdown from "./components/SortDropdown";
import Pagination from "./components/Pagination";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";



function App() {
  const {
    users,
    loading,
    error,
    addUser,
    updateUser,
    deleteUser,
  } = useUsers();

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  
  const [deleteId, setDeleteId] = useState(null);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] =
    useState("");

  const departments = [
    ...new Set(users.map((user) => user.company.name)),
  ];

  const filteredUsers = useMemo(() => {
    let data = [...users];

    
    data = data.filter((user) => {
      const name = user.name.toLowerCase();
      const email = user.email.toLowerCase();
      const department = user.company.name.toLowerCase();

      return (
        name.includes(searchTerm.toLowerCase()) ||
        email.includes(searchTerm.toLowerCase()) ||
        department.includes(searchTerm.toLowerCase())
      );
    });

    if (selectedDepartment) {
      data = data.filter(
        (user) =>
          user.company.name === selectedDepartment
      );
    }

    switch (sortOption) {
      case "name-asc":
        data.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "name-desc":
        data.sort((a, b) =>
          b.name.localeCompare(a.name)
        );
        break;

      case "email":
        data.sort((a, b) =>
          a.email.localeCompare(b.email)
        );
        break;

      case "department":
        data.sort((a, b) =>
          a.company.name.localeCompare(
            b.company.name
          )
        );
        break;

      default:
        break;
    }

    return data;
  }, [
    users,
    searchTerm,
    sortOption,
    selectedDepartment,
  ]);

  
  const {
    currentData,
    currentPage,
    totalPages,
    rowsPerPage,
    nextPage,
    previousPage,
    changeRowsPerPage,
  } = usePagination(filteredUsers);


  const handleAdd = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

 
  const handleDelete = (id) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    deleteUser(deleteId);

    toast.success("User deleted successfully!");

    setDeleteId(null);
  };

  const cancelDelete = () => {
    setDeleteId(null);
  };

  if (loading) return <Loader />;

  
if(error) return <ErrorMessage message={error}/>;
  return (
  <div className="container">
   
    <Navbar onAddUser={handleAdd} />

    <Modal
      isOpen={isModalOpen}
      onClose={() => {
        setEditingUser(null);
        setIsModalOpen(false);
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>
        {editingUser ? "Edit User" : "Add User"}
      </h2>

      <UserForm
        user={editingUser}
        addUser={addUser}
        updateUser={updateUser}
        onClose={() => {
          setEditingUser(null);
          setIsModalOpen(false);
        }}
       onSuccess={() => {
  setEditingUser(null);
  setIsModalOpen(false);
}}
      />
    </Modal>

 
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        marginBottom: "20px",
      }}
    >
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <SortDropdown
          sortOption={sortOption}
          setSortOption={setSortOption}
        />

        <button
          className="submit-btn"
          onClick={() => setIsFilterOpen(true)}
        >
          Filter
        </button>
      </div>
    </div>

    <UserTable
      users={currentData}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />


    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      rowsPerPage={rowsPerPage}
      nextPage={nextPage}
      previousPage={previousPage}
      changeRowsPerPage={changeRowsPerPage}
    />

  
    {deleteId && (
      <div className="modal-overlay">
        <div className="modal">
          <h2>Delete User</h2>

          <p style={{ margin: "20px 0" }}>
            Are you sure you want to delete this user?
          </p>

          <div className="btn-group">
            <button
              className="cancel-btn"
              onClick={cancelDelete}
            >
              Cancel
            </button>

            <button
              className="submit-btn"
              style={{ background: "#ef4444" }}
              onClick={confirmDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    )}

    {isFilterOpen && (
      <FilterModal
        departments={departments}
        selectedDepartment={selectedDepartment}
        setSelectedDepartment={setSelectedDepartment}
        onClose={() => setIsFilterOpen(false)}
      />
    )}

   
    <Toaster
      position="top-right"
      reverseOrder={false}
    />
  </div>
);

}

export default App;