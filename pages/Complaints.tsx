import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/mockDatabase';
import { Complaint, ComplaintStatus, Role, Staff } from '../types';
import { useAuth } from '../context/AuthContext';
import { AlertTriangle, CheckCircle, Clock, MessageSquare, Filter, UserCog } from 'lucide-react';

const Complaints = () => {
  const { user, currentBranch } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [filter, setFilter] = useState<'All' | ComplaintStatus>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState<string | null>(null); // ID of complaint to assign
  const [selectedStaffId, setSelectedStaffId] = useState('');

  // New Complaint Form
  const [newComplaint, setNewComplaint] = useState({
    title: '',
    description: '',
    category: 'General' as any,
    priority: 'Medium' as any,
  });

  useEffect(() => {
    if(!currentBranch) return;

    const data = MockDB.getComplaints(currentBranch.id);
    const staff = MockDB.getStaff(currentBranch.id);
    setStaffList(staff);

    if (user?.role === Role.RESIDENT) {
      setComplaints(data.filter(c => c.residentId === user.residentId || c.residentId === 'r1'));
    } else if (user?.role === Role.STAFF) {
      // Staff see assigned or open (if general staff, but keeping strict for now)
      setComplaints(data.filter(c => c.assignedStaffId === user.staffId));
    } else {
      setComplaints(data);
    }
  }, [user, currentBranch]);

  const handleSubmit = () => {
    if (!newComplaint.title || !currentBranch) return;
    const complaint: Complaint = {
      id: Math.random().toString(36).substr(2, 9),
      branchId: currentBranch.id,
      residentId: user?.residentId || 'r1',
      residentName: user?.name || 'Resident',
      title: newComplaint.title,
      description: newComplaint.description,
      category: newComplaint.category,
      priority: newComplaint.priority,
      status: ComplaintStatus.OPEN,
      createdAt: new Date().toISOString()
    };
    
    const all = MockDB.getComplaints();
    const updated = [complaint, ...all];
    MockDB.saveComplaints(updated);
    
    refreshComplaints(updated);
    setIsModalOpen(false);
    setNewComplaint({ title: '', description: '', category: 'General', priority: 'Medium' });
  };

  const handleStatusUpdate = (id: string, newStatus: ComplaintStatus) => {
    const all = MockDB.getComplaints();
    const updated = all.map(c => c.id === id ? { ...c, status: newStatus } : c);
    MockDB.saveComplaints(updated);
    refreshComplaints(updated);
  };

  const handleAssignStaff = () => {
    if (!assignModalOpen || !selectedStaffId) return;
    const staffMember = staffList.find(s => s.id === selectedStaffId);
    if (!staffMember) return;

    const all = MockDB.getComplaints();
    const updated = all.map(c => c.id === assignModalOpen ? { 
        ...c, 
        assignedStaffId: staffMember.id,
        assignedStaffName: staffMember.name,
        status: ComplaintStatus.IN_PROGRESS // Auto move to in-progress
    } : c);
    MockDB.saveComplaints(updated);
    refreshComplaints(updated);
    setAssignModalOpen(null);
    setSelectedStaffId('');
  };

  const refreshComplaints = (allData: Complaint[]) => {
      if (!currentBranch) return;
      if (user?.role === Role.RESIDENT) {
        setComplaints(allData.filter(c => c.branchId === currentBranch.id && (c.residentId === user.residentId || c.residentId === 'r1')));
    } else if (user?.role === Role.STAFF) {
        setComplaints(allData.filter(c => c.branchId === currentBranch.id && c.assignedStaffId === user.staffId));
    } else {
        setComplaints(allData.filter(c => c.branchId === currentBranch.id));
    }
  };

  const filteredComplaints = filter === 'All' ? complaints : complaints.filter(c => c.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
            {user?.role === Role.STAFF ? 'My Assigned Tasks' : 'Complaints & Requests'}
        </h2>
        {user?.role === Role.RESIDENT && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <MessageSquare size={18} /> New Complaint
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-gray-200 pb-2">
        {(['All', ComplaintStatus.OPEN, ComplaintStatus.IN_PROGRESS, ComplaintStatus.RESOLVED] as const).map(status => (
            <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    filter === status ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
                {status}
            </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredComplaints.length === 0 ? (
            <div className="text-center py-10 text-gray-500">No complaints found.</div>
        ) : (
            filteredComplaints.map(complaint => (
                <div key={complaint.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col md:flex-row gap-4 justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide
                                ${complaint.priority === 'High' ? 'bg-red-100 text-red-700' : 
                                  complaint.priority === 'Medium' ? 'bg-orange-100 text-orange-700' : 
                                  'bg-blue-100 text-blue-700'}`
                            }>
                                {complaint.priority}
                            </span>
                            <span className="text-gray-400 text-xs">{new Date(complaint.createdAt).toLocaleDateString()}</span>
                            <span className="text-gray-400 text-xs">• {complaint.category}</span>
                        </div>
                        <h3 className="font-bold text-gray-900 text-lg">{complaint.title}</h3>
                        <p className="text-gray-600 mt-1">{complaint.description}</p>
                        
                        <div className="flex gap-4 mt-2">
                            <p className="text-xs text-gray-400">By: {complaint.residentName}</p>
                            {complaint.assignedStaffName && (
                                <p className="text-xs text-indigo-600 font-medium">Assigned to: {complaint.assignedStaffName}</p>
                            )}
                        </div>
                        
                        {complaint.adminReply && (
                            <div className="mt-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
                                <p className="text-xs font-bold text-gray-700">Admin Response:</p>
                                <p className="text-sm text-gray-600">{complaint.adminReply}</p>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col items-end gap-3 min-w-[140px]">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium
                            ${complaint.status === ComplaintStatus.RESOLVED ? 'bg-green-100 text-green-700' : 
                              complaint.status === ComplaintStatus.IN_PROGRESS ? 'bg-blue-100 text-blue-700' : 
                              'bg-gray-100 text-gray-700'}`
                        }>
                            {complaint.status === ComplaintStatus.RESOLVED && <CheckCircle size={14} />}
                            {complaint.status === ComplaintStatus.IN_PROGRESS && <Clock size={14} />}
                            {complaint.status === ComplaintStatus.OPEN && <AlertTriangle size={14} />}
                            {complaint.status}
                        </div>

                        {(user?.role === Role.ADMIN || user?.role === Role.STAFF) && complaint.status !== ComplaintStatus.RESOLVED && (
                            <div className="flex flex-col gap-2 w-full">
                                <select 
                                    value={complaint.status} 
                                    onChange={(e) => handleStatusUpdate(complaint.id, e.target.value as ComplaintStatus)}
                                    className="text-sm border border-gray-300 rounded px-2 py-1 bg-white w-full"
                                >
                                    <option value={ComplaintStatus.OPEN}>Mark Open</option>
                                    <option value={ComplaintStatus.IN_PROGRESS}>In Progress</option>
                                    <option value={ComplaintStatus.RESOLVED}>Resolved</option>
                                </select>
                                
                                {user.role === Role.ADMIN && (
                                    <button 
                                        onClick={() => setAssignModalOpen(complaint.id)}
                                        className="text-xs flex items-center justify-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 rounded"
                                    >
                                        <UserCog size={12} /> {complaint.assignedStaffId ? 'Re-assign' : 'Assign Staff'}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            ))
        )}
      </div>

      {isModalOpen && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
         <div className="bg-white rounded-xl p-6 w-96">
             <h3 className="text-xl font-bold mb-4">Submit Complaint</h3>
             <div className="space-y-4">
                 <div>
                     <label className="block text-sm font-medium text-gray-700">Title</label>
                     <input type="text" className="w-full border p-2 rounded mt-1" value={newComplaint.title} onChange={e => setNewComplaint({...newComplaint, title: e.target.value})} />
                 </div>
                 <div>
                     <label className="block text-sm font-medium text-gray-700">Category</label>
                     <select className="w-full border p-2 rounded mt-1" value={newComplaint.category} onChange={e => setNewComplaint({...newComplaint, category: e.target.value as any})}>
                         <option>General</option>
                         <option>Water</option>
                         <option>Electricity</option>
                         <option>Other</option>
                     </select>
                 </div>
                 <div>
                     <label className="block text-sm font-medium text-gray-700">Priority</label>
                     <select className="w-full border p-2 rounded mt-1" value={newComplaint.priority} onChange={e => setNewComplaint({...newComplaint, priority: e.target.value as any})}>
                         <option>Low</option>
                         <option>Medium</option>
                         <option>High</option>
                     </select>
                 </div>
                 <div>
                     <label className="block text-sm font-medium text-gray-700">Description</label>
                     <textarea rows={3} className="w-full border p-2 rounded mt-1" value={newComplaint.description} onChange={e => setNewComplaint({...newComplaint, description: e.target.value})} />
                 </div>
             </div>
             <div className="flex gap-2 mt-6">
                 <button onClick={() => setIsModalOpen(false)} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                 <button onClick={handleSubmit} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Submit</button>
             </div>
         </div>
     </div>
      )}

      {assignModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-80">
                <h3 className="font-bold mb-4">Assign Staff</h3>
                <div className="space-y-2">
                    <label className="text-sm text-gray-600">Select Staff Member</label>
                    <select 
                        className="w-full border p-2 rounded"
                        value={selectedStaffId}
                        onChange={(e) => setSelectedStaffId(e.target.value)}
                    >
                        <option value="">-- Select --</option>
                        {staffList.map(s => (
                            <option key={s.id} value={s.id}>{s.name} ({s.role})</option>
                        ))}
                    </select>
                </div>
                <div className="flex gap-2 mt-4">
                     <button onClick={() => setAssignModalOpen(null)} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                     <button onClick={handleAssignStaff} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Assign</button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Complaints;