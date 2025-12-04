import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/mockDatabase';
import { Notice, Role } from '../types';
import { useAuth } from '../context/AuthContext';
import { BellRing, Calendar, Tag, Plus } from 'lucide-react';

const Notices = () => {
  const { user, currentBranch } = useAuth();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: '', content: '', type: 'General' });

  useEffect(() => {
    if (currentBranch) {
      setNotices(MockDB.getNotices(currentBranch.id));
    }
  }, [currentBranch]);

  const handlePost = () => {
    if (!newNotice.title || !currentBranch) return;
    
    const notice: Notice = {
      id: Math.random().toString(36).substr(2, 9),
      branchId: currentBranch.id,
      title: newNotice.title,
      content: newNotice.content,
      date: new Date().toISOString().split('T')[0],
      type: newNotice.type as any
    };

    const allNotices = MockDB.getNotices(); // Get all to save properly
    MockDB.saveNotices([notice, ...allNotices]);
    setNotices([notice, ...notices]);
    setIsModalOpen(false);
    setNewNotice({ title: '', content: '', type: 'General' });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Event': return 'bg-purple-100 text-purple-700';
      case 'Maintenance': return 'bg-orange-100 text-orange-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Notice Board</h2>
        {user?.role === Role.ADMIN && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus size={18} /> Post Notice
          </button>
        )}
      </div>

      <div className="grid gap-4">
        {notices.length === 0 ? (
          <div className="text-center py-10 text-gray-500">No active notices.</div>
        ) : (
          notices.map(notice => (
            <div key={notice.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                 <div>
                   <h3 className="text-lg font-bold text-gray-900">{notice.title}</h3>
                   <div className="flex gap-3 text-xs text-gray-500 mt-2">
                      <span className="flex items-center gap-1"><Calendar size={12}/> {notice.date}</span>
                      <span className={`px-2 py-0.5 rounded font-medium flex items-center gap-1 ${getTypeColor(notice.type)}`}>
                        <Tag size={12}/> {notice.type}
                      </span>
                   </div>
                 </div>
                 <BellRing className="text-indigo-200" size={24} />
              </div>
              <p className="mt-4 text-gray-600 leading-relaxed">
                {notice.content}
              </p>
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[500px]">
            <h3 className="text-xl font-bold mb-4">Create Notice</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input type="text" value={newNotice.title} onChange={e => setNewNotice({...newNotice, title: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <select value={newNotice.type} onChange={e => setNewNotice({...newNotice, type: e.target.value})} className="w-full border p-2 rounded mt-1">
                  <option>General</option>
                  <option>Event</option>
                  <option>Maintenance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Content</label>
                <textarea rows={4} value={newNotice.content} onChange={e => setNewNotice({...newNotice, content: e.target.value})} className="w-full border p-2 rounded mt-1" />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handlePost} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Post</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notices;