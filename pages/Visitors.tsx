import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/mockDatabase';
import { Visitor, Role } from '../types';
import { useAuth } from '../context/AuthContext';
import { Plus, Clock, Search } from 'lucide-react';

const Visitors = () => {
  const { user, currentBranch } = useAuth();
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [residents, setResidents] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    visitorName: '',
    phone: '',
    residentId: '',
    purpose: ''
  });

  useEffect(() => {
    if(currentBranch) {
        setVisitors(MockDB.getVisitors(currentBranch.id));
        setResidents(MockDB.getResidents(currentBranch.id));
    }
  }, [currentBranch]);

  const handleCheckIn = () => {
    if(!formData.visitorName || !formData.residentId || !currentBranch) return;

    const resident = residents.find(r => r.id === formData.residentId);

    const newVisitor: Visitor = {
      id: Math.random().toString(36).substr(2, 9),
      branchId: currentBranch.id,
      visitorName: formData.visitorName,
      phone: formData.phone,
      residentId: formData.residentId,
      residentName: resident?.name || 'Unknown',
      timeIn: new Date().toISOString(),
      purpose: formData.purpose
    };

    const all = MockDB.getVisitors();
    const updated = [newVisitor, ...all];
    MockDB.saveVisitors(updated);
    
    setVisitors([newVisitor, ...visitors]);
    setIsModalOpen(false);
    setFormData({ visitorName: '', phone: '', residentId: '', purpose: '' });
  };

  const handleCheckOut = (id: string) => {
    const all = MockDB.getVisitors();
    const updated = all.map(v => 
      v.id === id ? { ...v, timeOut: new Date().toISOString() } : v
    );
    MockDB.saveVisitors(updated);
    if(currentBranch) setVisitors(updated.filter(v => v.branchId === currentBranch.id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Visitor Log</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          <Plus size={18} /> Check-In Visitor
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Visitor</th>
              <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Visiting</th>
              <th className="px-6 py-4 font-semibold text-gray-700 text-sm">In Time</th>
              <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Out Time</th>
              <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visitors.map(visitor => (
              <tr key={visitor.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">{visitor.visitorName}</p>
                  <p className="text-xs text-gray-500">{visitor.phone}</p>
                  <p className="text-xs text-gray-400 mt-1">Purpose: {visitor.purpose}</p>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{visitor.residentName}</td>
                <td className="px-6 py-4 text-sm font-medium text-green-600">
                   {new Date(visitor.timeIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                   {visitor.timeOut ? (
                     <span className="text-red-600 font-medium">
                       {new Date(visitor.timeOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                     </span>
                   ) : (
                     <span className="text-gray-400 italic">--</span>
                   )}
                </td>
                <td className="px-6 py-4">
                   {!visitor.timeOut && (
                     <button 
                       onClick={() => handleCheckOut(visitor.id)}
                       className="text-indigo-600 hover:text-indigo-900 text-sm font-medium flex items-center gap-1"
                     >
                       <Clock size={14} /> Check Out
                     </button>
                   )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visitors.length === 0 && <div className="p-8 text-center text-gray-500">No visitors today.</div>}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-6 w-96">
            <h3 className="text-xl font-bold mb-4">Visitor Check-in</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Visitor Name</label>
                    <input type="text" className="w-full border p-2 rounded mt-1" value={formData.visitorName} onChange={e => setFormData({...formData, visitorName: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input type="tel" className="w-full border p-2 rounded mt-1" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Visiting Resident</label>
                    <select className="w-full border p-2 rounded mt-1" value={formData.residentId} onChange={e => setFormData({...formData, residentId: e.target.value})}>
                      <option value="">Select</option>
                      {residents.map(r => <option key={r.id} value={r.id}>{r.name} (Room {r.roomId})</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Purpose</label>
                    <input type="text" className="w-full border p-2 rounded mt-1" value={formData.purpose} onChange={e => setFormData({...formData, purpose: e.target.value})} />
                </div>
            </div>
            <div className="flex gap-2 mt-6">
                <button onClick={() => setIsModalOpen(false)} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                <button onClick={handleCheckIn} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Check In</button>
            </div>
        </div>
    </div>
      )}
    </div>
  );
};

export default Visitors;