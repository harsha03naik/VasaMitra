import React from 'react';
import { Bell, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';

const Navbar = () => {
  const { user, currentBranch, availableBranches, setBranch } = useAuth();
  
  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30 ml-64">
       <div className="flex items-center gap-4">
         {user?.role === Role.ADMIN ? (
             <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-lg border border-gray-200">
                <MapPin size={16} className="text-indigo-600 ml-2" />
                <select 
                  value={currentBranch?.id} 
                  onChange={(e) => setBranch(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-gray-700 focus:outline-none cursor-pointer"
                >
                    {availableBranches.map(b => (
                        <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                </select>
             </div>
         ) : (
            <div className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin size={16} />
                <span className="font-medium">{currentBranch?.name}</span>
            </div>
         )}
       </div>

       <div className="flex items-center gap-4">
         <div className="relative">
            <Bell size={20} className="text-gray-500 hover:text-indigo-600 cursor-pointer" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
         </div>
         <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right hidden md:block">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold">
                {user?.name.charAt(0)}
            </div>
         </div>
       </div>
    </div>
  );
};

export default Navbar;