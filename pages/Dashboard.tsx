import React, { useEffect, useState } from 'react';
import { MockDB } from '../services/mockDatabase';
import { DashboardStats, Role } from '../types';
import { Users, BedDouble, AlertCircle, DollarSign, Activity, CheckSquare } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { currentBranch, user, availableBranches, setBranch } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  // Local branch selector: supports 'all' to aggregate across branches
  const [selectedBranchId, setSelectedBranchId] = useState<string | 'all'>(() => currentBranch?.id || (availableBranches?.[0]?.id ?? 'all'));

  useEffect(() => {
    if (!user || !availableBranches) return;

    const idToUse = user.role === Role.RESIDENT ? user.residentId : (user.role === Role.STAFF ? user.staffId : user.id);

    if (selectedBranchId === 'all') {
      // Aggregate stats across all branches
      const allStats = availableBranches.map(b => MockDB.getStats(b.id, user.role, idToUse));
      const agg = allStats.reduce((acc, s) => ({
        totalRooms: acc.totalRooms + s.totalRooms,
        availableBeds: acc.availableBeds + s.availableBeds,
        totalResidents: acc.totalResidents + s.totalResidents,
        pendingComplaints: acc.pendingComplaints + s.pendingComplaints,
        pendingPaymentsAmount: acc.pendingPaymentsAmount + s.pendingPaymentsAmount,
        todaysVisitors: acc.todaysVisitors + s.todaysVisitors,
        myDueAmount: (acc.myDueAmount || 0) + (s.myDueAmount || 0),
        myOpenComplaints: (acc.myOpenComplaints || 0) + (s.myOpenComplaints || 0),
        myPendingTasks: (acc.myPendingTasks || 0) + (s.myPendingTasks || 0),
      }), { totalRooms: 0, availableBeds: 0, totalResidents: 0, pendingComplaints: 0, pendingPaymentsAmount: 0, todaysVisitors: 0 } as DashboardStats);
      setStats(agg);
    } else {
      const data = MockDB.getStats(selectedBranchId as string, user.role, idToUse);
      setStats(data);
    }
  }, [selectedBranchId, user, availableBranches]);

  if (!stats) return <div className="p-8 text-center text-gray-500">Loading Dashboard...</div>;

  let cards: any[] = [];

  if (user?.role === Role.ADMIN) {
      cards = [
        { label: 'Total Residents', value: stats.totalResidents, icon: Users, color: 'bg-blue-500' },
        { label: 'Available Beds', value: stats.availableBeds, icon: BedDouble, color: stats.availableBeds > 0 ? 'bg-green-500' : 'bg-red-500' },
        { label: 'Pending Complaints', value: stats.pendingComplaints, icon: AlertCircle, color: 'bg-orange-500' },
        { label: 'Due Payments', value: `₹${stats.pendingPaymentsAmount}`, icon: DollarSign, color: 'bg-red-600' },
      ];
  } else if (user?.role === Role.RESIDENT) {
      cards = [
        { label: 'My Due Amount', value: `₹${stats.myDueAmount}`, icon: DollarSign, color: (stats.myDueAmount || 0) > 0 ? 'bg-red-500' : 'bg-green-500' },
        { label: 'Open Complaints', value: stats.myOpenComplaints, icon: AlertCircle, color: 'bg-orange-500' },
        { label: 'Events', value: '2', icon: Activity, color: 'bg-purple-500' },
      ];
  } else if (user?.role === Role.STAFF) {
      cards = [
        { label: 'My Pending Tasks', value: stats.myPendingTasks, icon: CheckSquare, color: (stats.myPendingTasks || 0) > 0 ? 'bg-red-500' : 'bg-green-500' },
        { label: 'Total Open Complaints', value: stats.pendingComplaints, icon: AlertCircle, color: 'bg-orange-500' },
      ];
  }

  // Compute beds/occupancy using rooms data to produce accurate chart values
  const rooms = selectedBranchId === 'all'
    ? availableBranches.flatMap(b => MockDB.getRooms(b.id))
    : (currentBranch ? MockDB.getRooms(currentBranch.id) : MockDB.getRooms());
  const totalBeds = rooms.reduce((acc, r) => acc + (r.beds?.length || 0), 0);
  const occupiedBeds = totalBeds - stats.availableBeds;

  const occupancyData = [
    { name: 'Occupied', value: Math.max(0, occupiedBeds) },
    { name: 'Available', value: Math.max(0, stats.availableBeds) },
  ];

  // Build recent activity from real data (payments, complaints, visitors)
  const paymentsList = selectedBranchId === 'all' ? availableBranches.flatMap(b => MockDB.getPayments(b.id)) : (currentBranch ? MockDB.getPayments(currentBranch.id) : MockDB.getPayments());
  const complaintsList = selectedBranchId === 'all' ? availableBranches.flatMap(b => MockDB.getComplaints(b.id)) : (currentBranch ? MockDB.getComplaints(currentBranch.id) : MockDB.getComplaints());
  const visitorsList = selectedBranchId === 'all' ? availableBranches.flatMap(b => MockDB.getVisitors(b.id)) : (currentBranch ? MockDB.getVisitors(currentBranch.id) : MockDB.getVisitors());

  type Activity = { type: 'payment' | 'complaint' | 'visitor'; date: Date; title: string; subtitle: string; meta?: any };

  const paymentActivities: Activity[] = paymentsList.map(p => {
    const date = p.paymentDate ? new Date(p.paymentDate) : new Date(p.month + '-01');
    return {
      type: 'payment',
      date,
      title: `${p.residentName} paid ₹${p.amount.toLocaleString('en-IN')}`,
      subtitle: `${p.mode || 'Unknown'}${p.transactionId ? ` • ${p.transactionId}` : ''}`,
      meta: { id: p.id, residentId: p.residentId }
    };
  });

  const complaintActivities: Activity[] = complaintsList.map(c => ({
    type: 'complaint',
    date: new Date(c.createdAt),
    title: `${c.residentName} lodged: ${c.title}`,
    subtitle: `${c.category} • ${c.priority}`,
  }));

  const visitorActivities: Activity[] = visitorsList.map(v => ({
    type: 'visitor',
    date: new Date(v.timeIn),
    title: `${v.visitorName} checked in`,
    subtitle: `Visiting ${v.residentName}`,
  }));

  const recentActivities = [...paymentActivities, ...complaintActivities, ...visitorActivities]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 6);
  
  const COLORS = ['#4F46E5', '#10B981'];

  const formatCurrency = (v?: number) => v == null ? '₹0' : `₹${v.toLocaleString('en-IN')}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {user?.role === Role.ADMIN ? `Dashboard: ${selectedBranchId === 'all' ? 'All Branches' : currentBranch?.name}` : `Welcome, ${user?.name}`}
        </h2>

        {user?.role === Role.ADMIN && (
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-600">Branch</label>
            <select
              value={selectedBranchId}
              onChange={e => {
                const v = e.target.value;
                setSelectedBranchId(v === 'all' ? 'all' : v);
                // if a real branch was selected, persist it in context too
                if (v !== 'all') setBranch(v);
              }}
              className="border border-gray-200 p-2 rounded text-sm"
            >
              <option value="all">All Branches</option>
              {availableBranches.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-between transition-transform hover:scale-105">
            <div>
              <p className="text-sm font-medium text-gray-500">{card.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{card.label.toLowerCase().includes('due') || card.label.toLowerCase().includes('amount') ? formatCurrency(Number(String(card.value).replace(/[^0-9.-]+/g, '')) ) : card.value}</p>
            </div>
            <div className={`${card.color} p-3 rounded-lg text-white flex items-center justify-center`}>
              {card.label === 'Due Payments' ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 3h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M11 21c1-1 3-1 4 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <card.icon size={24} />
              )}
            </div>
          </div>
        ))}
      </div>

      {user?.role === Role.ADMIN && (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Occupancy Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-1">
          <h3 className="text-lg font-semibold mb-4">Bed Occupancy</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={occupancyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {occupancyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions or Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
           <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
             <Activity size={20} className="text-indigo-600"/>
             Recent Activity Log
           </h3>
           <div className="space-y-4">
             {recentActivities.map((a, idx) => {
               const href = a.type === 'payment' ? `/payments?paymentId=${a.meta?.id || ''}` : a.type === 'complaint' ? '/complaints' : '/visitors';
               return (
               <a key={idx} href={href} className="block">
                 <div className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                   <div className={`w-2 h-2 rounded-full mt-2 ${a.type === 'payment' ? 'bg-blue-500' : a.type === 'complaint' ? 'bg-orange-500' : 'bg-green-500'}`}></div>
                   <div>
                     <p className="text-sm font-medium text-gray-900">{a.title}</p>
                     <p className="text-xs text-gray-500">{a.subtitle}</p>
                     <span className="text-xs text-gray-400">{a.date.toLocaleString()}</span>
                   </div>
                 </div>
               </a>
             )})}
           </div>
        </div>
      </div>
      )}
    </div>
  );
};

export default Dashboard;