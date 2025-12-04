import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/mockDatabase';
import { Room, RoomType, Resident, Bed, Role } from '../types';
import { useAuth } from '../context/AuthContext';
import { Plus, UserPlus, Home, Bed as BedIcon, Edit2, Trash2 } from 'lucide-react';

const Rooms = () => {
  const { currentBranch, user } = useAuth();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [residents, setResidents] = useState<Resident[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const isAdmin = user?.role === Role.ADMIN;
  
  // Allocation Modal State
  const [allocationData, setAllocationData] = useState<{room: Room, bed: Bed} | null>(null);
  const [selectedResidentId, setSelectedResidentId] = useState('');

  // Form State
  const [newRoomNumber, setNewRoomNumber] = useState('');
  const [newRoomType, setNewRoomType] = useState<RoomType>(RoomType.NON_AC);
  const [newRoomCapacity, setNewRoomCapacity] = useState(2);
  const [newRoomPrice, setNewRoomPrice] = useState(0);

  const refreshData = () => {
    if (!currentBranch) return;
    setRooms(MockDB.getRooms(currentBranch.id));
    setResidents(MockDB.getResidents(currentBranch.id));
  };

  useEffect(() => {
    refreshData();
  }, [currentBranch]);

  const handleAddRoom = () => {
    if (!currentBranch) return;
    
    // Generate beds
    const beds: Bed[] = [];
    for(let i=0; i<newRoomCapacity; i++) {
        beds.push({
            id: `${Date.now()}-${i}`,
            label: String.fromCharCode(65 + i), // A, B, C...
            isOccupied: false
        });
    }

    if (editingRoomId) {
      // Update existing room
      const allRooms = MockDB.getRooms();
      const updated = allRooms.map(r => 
        r.id === editingRoomId
          ? { ...r, roomNumber: newRoomNumber, type: newRoomType, pricePerMonth: newRoomPrice }
          : r
      );
      MockDB.saveRooms(updated);
    } else {
      // Add new room
      const newRoom: Room = {
        id: Math.random().toString(36).substr(2, 9),
        branchId: currentBranch.id,
        roomNumber: newRoomNumber,
        type: newRoomType,
        beds: beds,
        pricePerMonth: newRoomPrice
      };
      const allRooms = MockDB.getRooms();
      const updated = [...allRooms, newRoom];
      MockDB.saveRooms(updated);
    }
    
    refreshData();
    setIsModalOpen(false);
    setEditingRoomId(null);
    setNewRoomNumber('');
    setNewRoomPrice(0);
  };

  const handleEditRoom = (room: Room) => {
    setNewRoomNumber(room.roomNumber);
    setNewRoomType(room.type);
    setNewRoomCapacity(room.beds.length);
    setNewRoomPrice(room.pricePerMonth);
    setEditingRoomId(room.id);
    setIsModalOpen(true);
  };

  const handleDeleteRoom = (id: string) => {
    if (confirm('Are you sure you want to delete this room?')) {
      const allRooms = MockDB.getRooms();
      const updated = allRooms.filter(r => r.id !== id);
      MockDB.saveRooms(updated);
      refreshData();
    }
  };

  const openAddRoomModal = () => {
    setEditingRoomId(null);
    setNewRoomNumber('');
    setNewRoomType(RoomType.NON_AC);
    setNewRoomCapacity(2);
    setNewRoomPrice(0);
    setIsModalOpen(true);
  };

  const handleAllocate = () => {
    if(!allocationData || !selectedResidentId) return;
    try {
      MockDB.allocateBed(selectedResidentId, allocationData.room.id, allocationData.bed.id);
      refreshData();
      setAllocationData(null);
      setSelectedResidentId('');
    } catch (e: any) {
      alert(e.message);
    }
  };

  const availableResidents = residents.filter(r => !r.bedId);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Rooms & Beds</h2>
        {isAdmin && (
          <button 
            onClick={openAddRoomModal}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus size={18} /> Add Room
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map(room => {
          const occupied = room.beds.filter(b => b.isOccupied).length;
          const total = room.beds.length;
          
          return (
            <div key={room.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                   <div className={`p-3 rounded-lg ${room.type === RoomType.AC ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                     <Home size={20} />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg">Room {room.roomNumber}</h3>
                     <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{room.type}</span>
                   </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-indigo-600">₹{room.pricePerMonth}</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Occupancy</span>
                  <span className={occupied === total ? 'text-red-500 font-medium' : 'text-green-600 font-medium'}>
                    {occupied} / {total}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full ${occupied === total ? 'bg-red-500' : 'bg-indigo-500'}`} 
                    style={{ width: `${(occupied / total) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Beds Grid */}
              <div className="grid grid-cols-2 gap-2 mt-4">
                 {room.beds.map(bed => {
                     const resident = bed.residentId ? residents.find(r => r.id === bed.residentId) : null;
                     return (
                         <div 
                           key={bed.id} 
                           onClick={() => !bed.isOccupied && setAllocationData({room, bed})}
                           className={`p-2 rounded border text-sm flex flex-col gap-1 cursor-pointer transition ${
                               bed.isOccupied 
                                 ? 'bg-red-50 border-red-100 cursor-default' 
                                 : 'bg-green-50 border-green-100 hover:bg-green-100'
                           }`}
                         >
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-1 font-semibold text-gray-700">
                                    <BedIcon size={14} />
                                    <span>{bed.label}</span>
                                </div>
                                <span className={`w-2 h-2 rounded-full ${bed.isOccupied ? 'bg-red-500' : 'bg-green-500'}`}></span>
                            </div>
                            {resident ? (
                                <span className="text-xs text-gray-600 truncate">{resident.name}</span>
                            ) : (
                                <span className="text-xs text-green-600 font-medium">Available</span>
                            )}
                         </div>
                     );
                 })}
              </div>

              {isAdmin && (
                <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                  <button 
                    onClick={() => handleEditRoom(room)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded text-sm font-medium"
                  >
                    <Edit2 size={14} /> Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteRoom(room.id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded text-sm font-medium"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add/Edit Room Modal */}
      {isModalOpen && isAdmin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 max-w-full">
            <h3 className="text-xl font-bold mb-4">{editingRoomId ? 'Edit Room' : 'Add New Room'}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Room Number</label>
                <input type="text" value={newRoomNumber} onChange={e => setNewRoomNumber(e.target.value)} className="w-full border p-2 rounded mt-1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <select value={newRoomType} onChange={e => setNewRoomType(e.target.value as RoomType)} className="w-full border p-2 rounded mt-1">
                  <option value={RoomType.NON_AC}>Non-AC</option>
                  <option value={RoomType.AC}>AC</option>
                </select>
              </div>
              {!editingRoomId && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Number of Beds</label>
                  <input type="number" value={newRoomCapacity} onChange={e => setNewRoomCapacity(Number(e.target.value))} className="w-full border p-2 rounded mt-1" />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700">Price/Month (₹)</label>
                <input type="number" value={newRoomPrice} onChange={e => setNewRoomPrice(Number(e.target.value))} className="w-full border p-2 rounded mt-1" />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => {setIsModalOpen(false); setEditingRoomId(null);}} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleAddRoom} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">{editingRoomId ? 'Update' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}

      {/* Allocate Modal */}
      {allocationData && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
         <div className="bg-white rounded-xl p-6 w-96 max-w-full">
           <h3 className="text-xl font-bold mb-1">Allocate Bed {allocationData.bed.label}</h3>
           <p className="text-sm text-gray-500 mb-4">Room {allocationData.room.roomNumber}</p>
           
           <div className="space-y-4">
             {availableResidents.length === 0 ? (
               <p className="text-red-500 text-sm">No unassigned residents in this branch.</p>
             ) : (
               <div>
                  <label className="block text-sm font-medium text-gray-700">Select Resident</label>
                  <select 
                    value={selectedResidentId} 
                    onChange={e => setSelectedResidentId(e.target.value)}
                    className="w-full border p-2 rounded mt-1"
                  >
                    <option value="">-- Select --</option>
                    {availableResidents.map(r => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
               </div>
             )}
           </div>
           <div className="flex gap-2 mt-6">
             <button onClick={() => setAllocationData(null)} className="flex-1 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
             <button 
              onClick={handleAllocate} 
              disabled={availableResidents.length === 0 || !selectedResidentId}
              className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            >
               Confirm
             </button>
           </div>
         </div>
       </div>
      )}
    </div>
  );
};

export default Rooms;