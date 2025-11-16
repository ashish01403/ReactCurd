import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ShowDetails({ onClose }) {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", number: "", gender: "" });

  const API = "http://localhost:8000/api/users"; // change to your Render URL when deployed

  // 📦 Fetch users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await axios.delete(`${API}/${id}`);
      fetchUsers(); 
    }
  };

  // ✏️ Edit user
  const handleEdit = (user) => {
    setEditUser(user._id);
    setForm({
      name: user.name,
      email: user.email,
      number: user.number,
      gender: user.gender,
    });
  };

  const handleUpdate = async () => {
    await axios.put(`${API}/${editUser}`, form);
    setEditUser(null);
    fetchUsers();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[850px] p-6 relative">
        <h2 className="text-xl font-semibold mb-4 text-center">User Details</h2>

        {/* TABLE */}
        <table className="w-full border border-gray-300 text-left text-sm mb-4">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-3 py-2">Name</th>
              <th className="border px-3 py-2">Email</th>
              <th className="border px-3 py-2">Number</th>
              <th className="border px-3 py-2">Gender</th>
              <th className="border px-3 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-gray-100">
                <td className="border px-3 py-2">{user.name}</td>
                <td className="border px-3 py-2">{user.email}</td>
                <td className="border px-3 py-2">{user.number}</td>
                <td className="border px-3 py-2">{user.gender}</td>
                <td className="border px-3 py-2 text-center">
                  <button
                    onClick={() => handleEdit(user)}
                    className="text-blue-500 hover:underline mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ✏️ EDIT FORM */}
        {editUser && (
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h3 className="text-lg font-semibold mb-2">Edit User</h3>
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border p-2 rounded w-full mb-2"
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border p-2 rounded w-full mb-2"
            />
            <input
              type="text"
              placeholder="Number"
              value={form.number}
              onChange={(e) => setForm({ ...form, number: e.target.value })}
              className="border p-2 rounded w-full mb-2"
            />
            <input
              type="text"
              placeholder="Gender"
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="border p-2 rounded w-full mb-2"
            />
            <button
              onClick={handleUpdate}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Update
            </button>
          </div>
        )}

        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl"
        >
          ×
        </button>
      </div>
    </div>
  );
}



