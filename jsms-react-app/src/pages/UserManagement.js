import React, { useState, useContext, useEffect } from 'react';
import { UserContext } from '../App';
import { ROLES } from '../App';

const UserManagement = () => {
  const { users, addUser, updateUser, deleteUser } = useContext(UserContext);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', username: '', password: '', role: ROLES.ADMIN });

  useEffect(() => {
    if (editingId) {
      const user = users.find(u => u.id === editingId);
      if (user) setEditForm({ name: user.name, username: user.username, password: user.password, role: user.role });
    }
  }, [editingId, users]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!editForm.name || !editForm.username || !editForm.password) return;
    addUser(editForm);
    setEditForm({ name: '', username: '', password: '', role: ROLES.ADMIN });
  };

  const handleEdit = (id) => {
    const formData = { ...editForm };
    updateUser(id, formData);
    setEditingId(null);
    setEditForm({ name: '', username: '', password: '', role: ROLES.ADMIN });
  };

  const startEdit = (user) => {
    setEditingId(user.id);
    setEditForm({ name: user.name, username: user.username, password: user.password, role: user.role });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent text-center mb-12">
          👥 User Management
        </h1>

        {/* Add/Edit Form */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-10 shadow-2xl mb-12 border border-white/60">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{editingId ? 'Edit User' : 'Add New User'}</h2>
          <form onSubmit={editingId ? (e) => handleEdit(editingId, e) : handleAdd} className="grid md:grid-cols-2 gap-6">
            <input name="name" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} placeholder="Full Name" className="p-5 border-2 border-gray-200 rounded-2xl focus:border-blue-400 focus:ring-2" required />
            <input name="username" value={editForm.username} onChange={(e) => setEditForm({...editForm, username: e.target.value})} placeholder="Username" className="p-5 border-2 border-gray-200 rounded-2xl focus:border-blue-400 focus:ring-2" required />
            <input name="password" type="password" value={editForm.password} onChange={(e) => setEditForm({...editForm, password: e.target.value})} placeholder="Password" className="p-5 border-2 border-gray-200 rounded-2xl focus:border-blue-400 focus:ring-2" required />
            <select name="role" value={editForm.role} onChange={(e) => setEditForm({...editForm, role: e.target.value})} className="p-5 border-2 border-gray-200 rounded-2xl focus:border-blue-400 focus:ring-2">
              <option value={ROLES.ADMIN}>Admin</option>
              <option value={ROLES.SUPERVISOR}>Supervisor</option>
              <option value={ROLES.KARYAWAN}>Karyawan</option>
            </select>
            <div className="md:col-span-2 flex gap-4">
              <button type="submit" className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-5 px-8 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all">
                {editingId ? 'Update User' : 'Add User'}
              </button>
              {editingId && (
                <button type="button" onClick={() => {setEditingId(null); setEditForm({name:'',username:'',password:'',role:ROLES.ADMIN});}} className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-5 px-8 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Users Table */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/60">
          <div className="p-8 border-b border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900">All Users ({users.length})</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                <tr>
                  <th className="p-6 text-left font-semibold">Name</th>
                  <th className="p-6 text-left font-semibold">Username</th>
                  <th className="p-6 text-left font-semibold">Role</th>
                  <th className="p-6 text-left font-semibold">Created</th>
                  <th className="p-6 text-center font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                    <td className="p-6 font-semibold">{user.name}</td>
                    <td className="p-6 font-mono bg-blue-50 px-4 py-2 rounded-xl">{user.username}</td>
                    <td>
                      <span className={`px-4 py-2 rounded-xl font-bold ${
                        user.role === ROLES.ADMIN ? 'bg-orange-100 text-orange-800' :
                        user.role === ROLES.SUPERVISOR ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-6">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="p-6 text-center">
                      <div className="flex gap-2 justify-center">
                        <button onClick={() => startEdit(user)} className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 text-sm font-semibold shadow-md transition-all">Edit</button>
                        <button onClick={() => deleteUser(user.id)} className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 text-sm font-semibold shadow-md transition-all">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;

