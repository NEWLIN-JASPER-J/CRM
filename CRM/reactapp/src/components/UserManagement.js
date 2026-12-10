import React, { useEffect, useState } from "react";
import { apiGet, apiPost } from "../utils/api";
import "./UserManagement.css";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ username: "", email: "", role: "SALES_REP" });

  useEffect(() => {
    apiGet("/api/users")
      .then((res) => setUsers(res))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newUser = await apiPost("/api/users", form);
      setUsers([...users, newUser]);
      setForm({ username: "", email: "", role: "SALES_REP" }); // reset form
    } catch (err) {
      console.error("Error creating user:", err);
    }
  };

  return (
    <div className="user-management-container">
      <h2 className="title">User Management</h2>

      <form className="user-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="ADMIN">Admin</option>
          <option value="SALES_REP">Sales Rep</option>
          <option value="ANALYST">Analyst</option>
        </select>
        <button type="submit">Add User</button>
      </form>

      {/* Users Table */}
      <div className="user-list">
        <h3>Existing Users</h3>
        <table>
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
