import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/mockDatabase';
import { Resident, Role } from '../types';
import { useAuth } from '../context/AuthContext';
import { Plus, Search, Mail, Phone, MapPin, Edit2, Trash2 } from 'lucide-react';

const Residents = () => {
  const { currentBranch, user } = useAuth();
  const [residents, setResidents] = useState<Resident[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const isAdmin = user?.role === Role.ADMIN;

  // Form State for new resident
  const [formData, setFormData] = useState<Partial<Resident>>({
    name: '',
    email: '',
    phone: '',
    age: 18,
    gender: 'Male',
    guardianName: '',
    guardianPhone: '',
    address: '',
    joinDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (currentBranch) {
        setResidents(MockDB.getResidents(currentBranch.id));
    }
  }, [currentBranch]);

  const handleSave = () => {
    if (!formData.name || !formData.email || !currentBranch) return;
    
    if (editingId) {
      // Update existing resident
      const allResidents = MockDB.getResidents();
      const updated = allResidents.map(r => 
        r.id === editingId 
          ? { ...r, ...formData }
          : r
      );
      MockDB.saveResidents(updated);
    } else {
      // Add new resident
      const newResident: Resident = {
        ...formData as Resident,
        id: Math.random().toString(36).substr(2, 9),
        branchId: currentBranch.id
      };
      
      const allResidents = MockDB.getResidents();
      const updated = [...allResidents, newResident];
      MockDB.saveResidents(updated);
    }
    
    // Update local state
    setResidents(MockDB.getResidents(currentBranch.id));
    
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ age: 18, gender: 'Male', joinDate: new Date().toISOString().split('T')[0] });
  };

  const handleEdit = (resident: Resident) => {
    setFormData(resident);
    setEditingId(resident.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this resident?')) {
      const allResidents = MockDB.getResidents();
      const updated = allResidents.filter(r => r.id !== id);
      MockDB.saveResidents(updated);
      setResidents(MockDB.getResidents(currentBranch.id));
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ age: 18, gender: 'Male', joinDate: new Date().toISOString().split('T')[0] });
    setIsModalOpen(true);
  };

  const filtered = residents.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) || 
    r.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Residents</h2>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          {isAdmin && (
            <button 
              onClick={openAddModal}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              <Plus size={18} /> Add
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Name</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Contact</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Room / Bed</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Guardian</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Joined</th>
                {isAdmin && <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(resident => {
                const room = resident.roomId ? MockDB.getRooms().find(r => r.id === resident.roomId) : null;
                const bed = room ? room.beds.find(b => b.id === resident.bedId) : null;

                return (
                    <tr key={resident.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                            {resident.name.charAt(0)}
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">{resident.name}</p>
                            <p className="text-xs text-gray-500">ID: {resident.id}</p>
                        </div>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex flex-col gap-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <Mail size={14} /> {resident.email}
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone size={14} /> {resident.phone}
                        </div>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        {room && bed ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Room {room.roomNumber} - Bed {bed.label}
                        </span>
                        ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Unallocated
                        </span>
                        )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                        <p className="font-medium">{resident.guardianName}</p>
                        <p className="text-xs">{resident.guardianPhone}</p>
                    </td>
                    <td className="px-6 py-4">
                        <span className="text-sm text-gray-500">{resident.joinDate}</span>
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-4 flex gap-2">
                        <button 
                          onClick={() => handleEdit(resident)}
                          className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                        >
                          <Edit2 size={16} /> Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(resident.id)}
                          className="text-red-600 hover:text-red-900 flex items-center gap-1"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </td>
                    )}
                    </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No residents found matching your search.
          </div>
        )}
      </div>

      {/* Add/Edit Resident Modal */}
      {isModalOpen && isAdmin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[600px] max-w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">{editingId ? 'Edit Resident' : 'Register New Resident'}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                 <label className="text-sm font-medium">Full Name</label>
                 <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                 <label className="text-sm font-medium">Email</label>
                 <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                 <label className="text-sm font-medium">Phone</label>
                 <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                 <label className="text-sm font-medium">Age</label>
                 <input type="number" value={formData.age} onChange={e => setFormData({...formData, age: Number(e.target.value)})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                 <label className="text-sm font-medium">Gender</label>
                 <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value as any})} className="w-full border p-2 rounded mt-1">
                   <option value="Male">Male</option>
                   <option value="Female">Female</option>
                   <option value="Other">Other</option>
                 </select>
              </div>
              <div>
                 <label className="text-sm font-medium">Guardian Name</label>
                 <input type="text" value={formData.guardianName} onChange={e => setFormData({...formData, guardianName: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                 <label className="text-sm font-medium">Guardian Phone</label>
                 <input type="tel" value={formData.guardianPhone} onChange={e => setFormData({...formData, guardianPhone: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div className="col-span-2">
                 <label className="text-sm font-medium">Address</label>
                 <textarea value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full border p-2 rounded mt-1" rows={2} />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => {setIsModalOpen(false); setEditingId(null);}} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">{editingId ? 'Update' : 'Register'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Residents;