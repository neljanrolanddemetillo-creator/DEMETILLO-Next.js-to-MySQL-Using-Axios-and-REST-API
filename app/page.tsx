"use client";

import { useState, useEffect } from "react";
import axios from "axios";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/users");
        setUsers(response.data);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const addUser = async () => {
    if (!name || !email) return;

    try {
      const response = await axios.post("/api/users", { name, email });
      setUsers([...users, response.data]);
      setName("");
      setEmail("");
    } catch (err) {
      console.error(err);
      setError("Failed to add user");
    }
  };

  const updateUser = async () => {
    if (!editingUser || !name || !email) return;

    try {
      await axios.put(`/api/users/${editingUser.id}`, { name, email });
      setUsers(users.map((user) =>
        user.id === editingUser.id ? { ...user, name, email } : user
      ));
      setEditingUser(null);
      setName("");
      setEmail("");
    } catch (err) {
      console.error(err);
      setError("Failed to update user");
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`/api/users/${id}`);
      setUsers(users.filter((user) => user.id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete user");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-8 text-white">
      <div className="w-full max-w-3xl bg-gray-900 shadow rounded p-6">
        <h1 className="text-2xl font-bold mb-4 text-white">User there own </h1>

        {loading && <p>Loading users...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {/* Add / Update User Form */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            className="border border-gray-700 bg-gray-800 p-2 rounded text-white flex-1"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="border border-gray-700 bg-gray-800 p-2 rounded text-white flex-1"
          />
          <button
            onClick={editingUser ? updateUser : addUser}
            className="bg-gray-700 text-white p-2 rounded hover:bg-gray-600"
          >
            {editingUser ? "Update User" : "Add User"}
          </button>
        </div>

        {/* Users List */}
        <div className="mt-6">
          <h2 className="text-xl font-medium mb-2">Users</h2>
          <ul>
            {users.map((user) => (
              <li
                key={user.id}
                className="flex justify-between items-center py-2 border-b border-gray-700"
              >
                <span>{user.name} - {user.email}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setName(user.name);
                      setEmail(user.email);
                      setEditingUser(user);
                    }}
                    className="bg-yellow-500 text-white p-1 rounded hover:bg-yellow-400"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="bg-red-600 text-white p-1 rounded hover:bg-red-500"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}



