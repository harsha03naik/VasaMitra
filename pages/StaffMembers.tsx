import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/mockDatabase';
import { Staff } from '../types';
import { useAuth } from '../context/AuthContext';
import { Plus, Search, Phone, Mail, HardHat, Briefcase } from 'lucide-react';

const StaffMembers = () => {
  const { currentBranch } = useAuth();
  const [staff, setStaff] = useState<Staff[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStaff, setNewStaff] = useState<Partial<Staff>>({
    name: '',
    email: '',
    phone: '',
    role: 'General',
    status: 'Active',
    joinDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (currentBranch) {
        setStaff(MockDB.getStaff(currentBranch.id));
    }
  }, [currentBranch]);

  const handleSave = () => {
    if (!newStaff.name || !currentBranch) return;

    const staffMember: Staff = {
        ...newStaff as Staff,
        id: Math.random().toString(36).substr(2, 9),
        branchId: currentBranch.id
    };

    const all = MockDB.getStaff();
    const updated = [staffMember, ...all];
    MockDB.saveStaff(updated);
    setStaff([staffMember, ...staff]);
    setIsModalOpen(false);
    setNewStaff({
        name: '',
        email: '',
        phone: '',
        role: 'General',
        status: 'Active',
        joinDate: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Staff Management</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          <Plus size={18} /> Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {staff.map(member => (
              <div key={member.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xl">
                              {member.name.charAt(0)}
                          </div>
                          <div>
                              <h3 className="font-bold text-gray-900">{member.name}</h3>
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                                  <Briefcase size={10} /> {member.role}
                              </span>
                          </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${member.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                          {member.status}
                      </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                          <Mail size={16} className="text-gray-400" /> {member.email}
                      </div>
                      <div className="flex items-center gap-2">
                          <Phone size={16} className="text-gray-400" /> {member.phone}
                      </div>
                  </div>
              </div>
          ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[500px]">
            <h3 className="text-xl font-bold mb-4">Add Staff Member</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" value={newStaff.name} onChange={e => setNewStaff({...newStaff, name: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Role / Designation</label>
                <select value={newStaff.role} onChange={e => setNewStaff({...newStaff, role: e.target.value as any})} className="w-full border p-2 rounded mt-1">
                   <option>Housekeeping</option>
                   <option>Electrician</option>
                   <option>Plumber</option>
                   <option>Security</option>
                   <option>General</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" value={newStaff.email} onChange={e => setNewStaff({...newStaff, email: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input type="tel" value={newStaff.phone} onChange={e => setNewStaff({...newStaff, phone: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffMembers;