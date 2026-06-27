import { useState, useEffect } from "react";
import toast from "react-hot-toast";

function UserForm({
  user,
  addUser,
  updateUser,
  onClose,
  onSuccess,
}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    if (user) {
      const names = user.name ? user.name.split(" ") : [];

      setFormData({
        firstName: names[0] || "",
        lastName: names.slice(1).join(" ") || "",
        email: user.email || "",
        department: user.company?.name || "",
      });
    } else {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.department.trim()
    ) {
      toast.error("All fields are required");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const newUser = {
      id: user ? user.id : null,
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      company: {
        name: formData.department,
      },
    };

    if (user) {
      updateUser(newUser);
      toast.success("User updated successfully");
    } else {
      addUser(newUser);
      toast.success("User added successfully");
    }

    if (onSuccess) onSuccess();

    if (onClose) onClose();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>First Name</label>

      <input
        type="text"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
        placeholder="Enter First Name"
      />

      <label>Last Name</label>

      <input
        type="text"
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
        placeholder="Enter Last Name"
      />

      <label>Email</label>

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter Email"
      />

      <label>Department</label>

      <input
        type="text"
        name="department"
        value={formData.department}
        onChange={handleChange}
        placeholder="Enter Department"
      />

      <div className="btn-group">
        <button
          type="button"
          className="cancel-btn"
          onClick={onClose}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="submit-btn"
        >
          {user ? "Update User" : "Add User"}
        </button>
      </div>
    </form>
  );
}

export default UserForm;