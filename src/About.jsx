import React, { useEffect, useState } from 'react'

const About = () => {
  const API_URL = 'https://jsonplaceholder.typicode.com/users'

  //  State Management
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [editingId, setEditingId] = useState(null)

  //  Load Data — from LocalStorage first, else from API
  useEffect(() => {
    const loadUsers = async () => {
      const saved = localStorage.getItem('users')

      if (saved) {
        setUsers(JSON.parse(saved))
        return
      }

      try {
        const res = await fetch(API_URL)
        const data = await res.json()
        setUsers(data)
        localStorage.setItem('users', JSON.stringify(data))
      } catch (err) {
        console.error(' Error fetching users:', err)
      }
    }

    loadUsers()
  }, [])

  //  Sync State + LocalStorage
  const syncUsers = (updated) => {
    setUsers(updated)
    localStorage.setItem('users', JSON.stringify(updated))
  }

  //  Add User
  const handleAdd = async () => {
    if (!name.trim() || !email.trim()) return alert('Please fill all fields')

    const newUser = { id: Date.now(), name, email }

    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      })

      const updated = [...users, newUser]
      syncUsers(updated)
      setName('')
      setEmail('')
    } catch (err) {
      console.error(' Error adding user:', err)
    }
  }

  //  Start Editing
  const handleEdit = (id, name, email) => {
    setEditingId(id)
    setEditName(name)
    setEditEmail(email)
  }

  //  Update User
  const handleUpdate = async () => {
    const updatedUser = { id: editingId, name: editName, email: editEmail }

    try {
      // await fetch(`${API_URL}/${editingId}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(updatedUser),
      // })

      const updated = users.map((u) => (u.id === editingId ? updatedUser : u))
      syncUsers(updated)
      cancelEdit()
    } catch (err) {
      console.error(' Error updating user:', err)
    }
  }

  //  Delete User
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return

    try {
      // await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      const updated = users.filter((u) => u.id !== id)
      syncUsers(updated)
    } catch (err) {
      console.error(' Error deleting user:', err)
    }
  }

  //  Cancel Edit Mode
  const cancelEdit = () => {
    setEditingId(null)
    setEditName('')
    setEditEmail('')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
 User Management System
        </h1>

        {/* User Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 rounded-lg shadow-sm">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((u, index) => (
                  <tr
                    key={u.id}
                    className="odd:bg-gray-50 even:bg-gray-100 hover:bg-blue-50 transition"
                  >
                    <td className="p-3 text-center">{index + 1}</td>
                    <td className="p-3">{u.name}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3 flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(u.id, u.name, u.email)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-500">
                    No users found 
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Add User Form */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3 text-gray-700"> Add New User</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded-lg w-full sm:w-1/2"
            />
            <input
              type="text"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-2 rounded-lg w-full sm:w-1/2"
            />
            <button
              onClick={handleAdd}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
            >
      Add User
            </button>
          </div>
        </div>

        {/* Edit User Form */}
        {editingId && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-3 text-gray-700"> Edit User</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="border p-2 rounded-lg w-full sm:w-1/2"
              />
              <input
                type="text"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="border p-2 rounded-lg w-full sm:w-1/2"
              />
              <button
                onClick={handleUpdate}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Update
              </button>
              <button
                onClick={cancelEdit}
                className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default About
