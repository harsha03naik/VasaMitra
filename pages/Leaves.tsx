import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/mockDatabase';
import { LeaveRequest, LeaveStatus, Role } from '../types';
import { useAuth } from '../context/AuthContext';
import { CalendarDays, CheckCircle, XCircle, Clock } from 'lucide-react';

const Leaves = () => {
  const { user, currentBranch } = useAuth();
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ startDate: '', endDate: '', reason: '' });

  useEffect(() => {
    if (currentBranch) {
       const allLeaves = MockDB.getLeaves(currentBranch.id);
       // Filter for residents
       if (user?.role === Role.RESIDENT) {
         setLeaves(allLeaves.filter(l => l.residentId === user.residentId || l.residentId === 'r1')); // Mock r1 match
       } else {
         setLeaves(allLeaves);
       }
    }
  }, [currentBranch, user]);

  const handleApply = () => {
    if (!formData.startDate || !currentBranch) return;
    
    const request: LeaveRequest = {
      id: Math.random().toString(36).substr(2, 9),
      branchId: currentBranch.id,
      residentId: user?.residentId || 'r1',
      residentName: user?.name || 'Current User',
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason,
      status: LeaveStatus.PENDING
    };

    const all = MockDB.getLeaves();
    MockDB.saveLeaves([request, ...all]);
    setLeaves([request, ...leaves]);
    setIsModalOpen(false);
    setFormData({ startDate: '', endDate: '', reason: '' });
  };

  const handleStatus = (id: string, status: LeaveStatus) => {
    const all = MockDB.getLeaves();
    const updated = all.map(l => l.id === id ? { ...l, status } : l);
    MockDB.saveLeaves(updated);
    if(currentBranch) setLeaves(updated.filter(l => l.branchId === currentBranch.id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Leave Requests</h2>
        {user?.role === Role.RESIDENT && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <CalendarDays size={18} /> Apply Leave
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                    <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Resident</th>
                    <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Dates</th>
                    <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Reason</th>
                    <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Status</th>
                    {user?.role === Role.ADMIN && <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Action</th>}
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {leaves.map(leave => (
                    <tr key={leave.id}>
                        <td className="px-6 py-4 font-medium">{leave.residentName}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{leave.startDate} to {leave.endDate}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{leave.reason}</td>
                        <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium 
                                ${leave.status === LeaveStatus.APPROVED ? 'bg-green-100 text-green-800' : 
                                  leave.status === LeaveStatus.REJECTED ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                {leave.status === LeaveStatus.APPROVED && <CheckCircle size={12}/>}
                                {leave.status === LeaveStatus.REJECTED && <XCircle size={12}/>}
                                {leave.status === LeaveStatus.PENDING && <Clock size={12}/>}
                                {leave.status}
                            </span>
                        </td>
                        {user?.role === Role.ADMIN && (
                            <td className="px-6 py-4 flex gap-2">
                                {leave.status === LeaveStatus.PENDING && (
                                    <>
                                    <button onClick={() => handleStatus(leave.id, LeaveStatus.APPROVED)} className="text-green-600 hover:bg-green-50 p-1 rounded">Approve</button>
                                    <button onClick={() => handleStatus(leave.id, LeaveStatus.REJECTED)} className="text-red-600 hover:bg-red-50 p-1 rounded">Reject</button>
                                    </>
                                )}
                            </td>
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[400px]">
            <h3 className="text-xl font-bold mb-4">Apply for Leave</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Start Date</label>
                <input type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">End Date</label>
                <input type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Reason</label>
                <textarea rows={2} value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleApply} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaves;