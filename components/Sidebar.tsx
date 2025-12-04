import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BedDouble, Users, CreditCard, MessageSquare, LogOut, ShieldCheck, BellRing, CalendarDays, HardHat } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';

const Sidebar = () => {
  const { user, logout } = useAuth();
  
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard', roles: [Role.ADMIN, Role.RESIDENT, Role.STAFF] },
    { to: '/rooms', icon: BedDouble, label: 'Rooms & Beds', roles: [Role.ADMIN] },
    { to: '/residents', icon: Users, label: 'Residents', roles: [Role.ADMIN, Role.SECURITY] },
    { to: '/staff', icon: HardHat, label: 'Staff & Tasks', roles: [Role.ADMIN] },
    { to: '/payments', icon: CreditCard, label: 'Payments', roles: [Role.ADMIN, Role.RESIDENT] },
    { to: '/complaints', icon: MessageSquare, label: 'Complaints', roles: [Role.ADMIN, Role.RESIDENT, Role.STAFF] },
    { to: '/visitors', icon: ShieldCheck, label: 'Visitor Log', roles: [Role.ADMIN, Role.SECURITY, Role.RESIDENT] },
    { to: '/notices', icon: BellRing, label: 'Notice Board', roles: [Role.ADMIN, Role.RESIDENT, Role.STAFF, Role.SECURITY] },
    { to: '/leaves', icon: CalendarDays, label: 'Leave Requests', roles: [Role.ADMIN, Role.RESIDENT, Role.SECURITY] },
  ];

  return (
    <div className="w-64 bg-indigo-900 text-white min-h-screen flex flex-col fixed left-0 top-0 h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
           <BedDouble className="h-8 w-8 text-indigo-400" />
           Vasa•Mitra
        </h1>
        <p className="text-indigo-300 text-xs mt-2 ml-10 tracking-wider uppercase">
          {user?.role === Role.ADMIN ? 'Multi-Branch' : user?.role + ' Portal'}
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
        {navItems.filter(item => item.roles.includes(user?.role || Role.RESIDENT)).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? 'bg-indigo-700 text-white' : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'
              }`
            }
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-indigo-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2 text-red-300 hover:bg-red-900/20 hover:text-red-200 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;