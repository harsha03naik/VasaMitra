import React, { useState, useEffect } from 'react';
import { MockDB } from '../services/mockDatabase';
import { Payment, PaymentStatus, Role, Resident, Room } from '../types';
import { useAuth } from '../context/AuthContext';
import { Download, CheckCircle, Clock, AlertTriangle, Plus, Filter, X, Eye, Home } from 'lucide-react';

const Payments = () => {
  const { currentBranch, user } = useAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [residents, setResidents] = useState<Resident[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterMonth, setFilterMonth] = useState(new Date().toISOString().slice(0, 7));
  const [filterStatus, setFilterStatus] = useState<PaymentStatus | 'All'>('All');
  const [filterResident, setFilterResident] = useState('');
  const [selectedResident, setSelectedResident] = useState<Resident | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Form
  const [newPayment, setNewPayment] = useState({
    residentId: '',
    amount: 0,
    month: new Date().toISOString().slice(0, 7),
    status: PaymentStatus.DUE,
    mode: 'Cash' as const,
    transactionId: '',
    remarks: ''
  });

  useEffect(() => {
    if (currentBranch) {
      setPayments(MockDB.getPayments(currentBranch.id));
      setResidents(MockDB.getResidents(currentBranch.id));
      setRooms(MockDB.getRooms(currentBranch.id));
    }
  }, [currentBranch]);

  const isAdmin = user?.role === Role.ADMIN;
  const myPayments = payments.filter(p => p.residentId === user?.residentId);

  // Get resident's payment info summary
  const getResidentPaymentInfo = (residentId: string) => {
    const residentPayments = payments.filter(p => p.residentId === residentId);
    const totalPaid = residentPayments
      .filter(p => p.status === PaymentStatus.PAID)
      .reduce((sum, p) => sum + p.amount, 0);
    const totalDue = residentPayments
      .filter(p => p.status === PaymentStatus.DUE || p.status === PaymentStatus.OVERDUE)
      .reduce((sum, p) => sum + p.amount, 0);
    
    const latestPayment = residentPayments.sort((a, b) => {
      const dateA = a.paymentDate ? new Date(a.paymentDate).getTime() : 0;
      const dateB = b.paymentDate ? new Date(b.paymentDate).getTime() : 0;
      return dateB - dateA;
    })[0];

    let overallStatus: PaymentStatus | 'OVERDUE' = PaymentStatus.PAID;
    if (totalDue > 0) {
      const hasOverdue = residentPayments.some(p => p.status === PaymentStatus.OVERDUE);
      overallStatus = hasOverdue ? 'OVERDUE' : PaymentStatus.DUE;
    }

    return {
      totalPaid,
      totalDue,
      latestPayment,
      overallStatus,
      totalRecords: residentPayments.length,
      paymentHistory: residentPayments.sort((a, b) => {
        const dateA = a.paymentDate ? new Date(a.paymentDate).getTime() : 0;
        const dateB = b.paymentDate ? new Date(b.paymentDate).getTime() : 0;
        return dateB - dateA;
      })
    };
  };

  // Get resident's room info
  const getResidentRoomInfo = (residentId: string) => {
    const resident = residents.find(r => r.id === residentId);
    if (!resident?.roomId) return null;
    const room = rooms.find(r => r.id === resident.roomId);
    if (!room) return null;
    const bed = room.beds.find(b => b.id === resident.bedId);
    return {
      roomNumber: room.roomNumber,
      roomType: room.type,
      price: room.pricePerMonth,
      bedLabel: bed?.label || 'N/A'
    };
  };

  const getFilteredPayments = () => {
    let filtered = isAdmin ? payments : myPayments;
    
    if (filterMonth) {
      filtered = filtered.filter(p => p.month === filterMonth);
    }
    if (filterStatus !== 'All') {
      filtered = filtered.filter(p => p.status === filterStatus);
    }
    if (filterResident && isAdmin) {
      filtered = filtered.filter(p => p.residentId === filterResident);
    }
    
    return filtered.sort((a, b) => {
      const dateA = a.paymentDate ? new Date(a.paymentDate).getTime() : 0;
      const dateB = b.paymentDate ? new Date(b.paymentDate).getTime() : 0;
      return dateB - dateA;
    });
  };

  const handleAddPaymentRecord = () => {
    const res = residents.find(r => r.id === newPayment.residentId);
    if (!res || !currentBranch) return;

    const room = rooms.find(r => r.id === res.roomId);
    const roomPrice = room?.pricePerMonth || newPayment.amount;

    const record: Payment = {
      id: Math.random().toString(36).substr(2, 9),
      branchId: currentBranch.id,
      residentId: res.id,
      residentName: res.name,
      amount: newPayment.amount || roomPrice,
      month: newPayment.month,
      status: newPayment.status,
      mode: newPayment.mode,
      transactionId: newPayment.transactionId || undefined,
      remarks: newPayment.remarks || undefined
    };
    
    if (record.status === PaymentStatus.PAID) {
      record.paymentDate = new Date().toISOString();
    }
    
    const all = MockDB.getPayments();
    const updated = [record, ...all];
    MockDB.savePayments(updated);
    setPayments([record, ...payments]);
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setNewPayment({
      residentId: '',
      amount: 0,
      month: new Date().toISOString().slice(0, 7),
      status: PaymentStatus.DUE,
      mode: 'Cash',
      transactionId: '',
      remarks: ''
    });
  };

  const handleMarkPaid = (id: string) => {
    const all = MockDB.getPayments();
    const updated = all.map(p => {
      if (p.id === id) {
        return { 
          ...p, 
          status: PaymentStatus.PAID, 
          paymentDate: new Date().toISOString(), 
          mode: p.mode || 'Cash' as const 
        };
      }
      return p;
    });
    MockDB.savePayments(updated);
    if (currentBranch) {
      setPayments(updated.filter(p => p.branchId === currentBranch.id));
    }
  };

  const getStatusColor = (status: PaymentStatus | 'OVERDUE') => {
    switch (status) {
      case PaymentStatus.PAID: return 'bg-green-100 text-green-800';
      case PaymentStatus.DUE: return 'bg-yellow-100 text-yellow-800';
      case 'OVERDUE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCardColor = (status: PaymentStatus | 'OVERDUE') => {
    switch (status) {
      case PaymentStatus.PAID: return 'bg-green-50 border-green-200 text-green-900';
      case PaymentStatus.DUE: return 'bg-yellow-50 border-yellow-200 text-yellow-900';
      case 'OVERDUE': return 'bg-red-50 border-red-200 text-red-900';
      default: return 'bg-gray-50 border-gray-200 text-gray-900';
    }
  };

  const getStatusIcon = (status: PaymentStatus | 'OVERDUE') => {
    switch (status) {
      case PaymentStatus.PAID: return <CheckCircle size={16} className="text-green-600" />;
      case PaymentStatus.DUE: return <Clock size={16} className="text-yellow-600" />;
      case 'OVERDUE': return <AlertTriangle size={16} className="text-red-600" />;
      default: return null;
    }
  };

  const filteredPayments = getFilteredPayments();

  // Calculate statistics for admin
  const stats = isAdmin ? {
    totalDue: payments.filter(p => p.status === PaymentStatus.DUE || p.status === PaymentStatus.OVERDUE).reduce((sum, p) => sum + p.amount, 0),
    totalPaid: payments.filter(p => p.status === PaymentStatus.PAID).reduce((sum, p) => sum + p.amount, 0),
    paidUp: residents.filter(r => getResidentPaymentInfo(r.id).overallStatus === PaymentStatus.PAID).length,
    duePending: residents.filter(r => getResidentPaymentInfo(r.id).overallStatus === PaymentStatus.DUE).length,
    overdue: residents.filter(r => getResidentPaymentInfo(r.id).overallStatus === 'OVERDUE').length,
  } : null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
          {isAdmin ? 'Fee Collection & Payment Status' : 'My Payment History'}
        </h2>
        {isAdmin && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus size={18} /> Record Fee
          </button>
        )}
      </div>

      {/* Admin Statistics */}
      {isAdmin && stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <p className="text-sm text-green-600 font-medium">Paid Up Residents</p>
            <p className="text-3xl font-bold text-green-900">{stats.paidUp}</p>
            <p className="text-xs text-green-600 mt-1">₹{stats.totalPaid.toLocaleString('en-IN')} collected</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-4 border border-yellow-200">
            <p className="text-sm text-yellow-600 font-medium">Pending Payment</p>
            <p className="text-3xl font-bold text-yellow-900">{stats.duePending}</p>
            <p className="text-xs text-yellow-600 mt-1">₹{stats.totalDue.toLocaleString('en-IN')} due</p>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 border border-red-200">
            <p className="text-sm text-red-600 font-medium">Overdue</p>
            <p className="text-3xl font-bold text-red-900">{stats.overdue}</p>
            <p className="text-xs text-red-600 mt-1">Requires immediate action</p>
          </div>
        </div>
      )}

      {/* TABLE VIEW - All Transactions */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          📋 All Payment Transactions
        </h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {isAdmin && <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Resident</th>}
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Month</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Amount</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Status</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Mode</th>
                <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Details</th>
                {isAdmin && <th className="px-6 py-4 font-semibold text-gray-700 text-sm">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPayments.length > 0 ? (
                filteredPayments.map(payment => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    {isAdmin && (
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">{payment.residentName}</p>
                        <p className="text-xs text-gray-400">#{payment.residentId}</p>
                      </td>
                    )}
                    <td className="px-6 py-4 text-gray-600 font-medium">{payment.month}</td>
                    <td className="px-6 py-4 font-bold text-gray-900">₹{payment.amount.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status as any)}`}>
                          {getStatusIcon(payment.status as any)}
                          {payment.status}
                        </span>
                      </div>
                      {payment.paymentDate && (
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(payment.paymentDate).toLocaleDateString('en-IN')}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {payment.mode || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div className="space-y-1">
                        {payment.transactionId && (
                          <p className="text-xs"><span className="font-medium">TxnID:</span> {payment.transactionId}</p>
                        )}
                        {payment.remarks && (
                          <p className="text-xs"><span className="font-medium">Remarks:</span> {payment.remarks}</p>
                        )}
                        {!payment.transactionId && !payment.remarks && (
                          <p className="text-xs text-gray-400">—</p>
                        )}
                      </div>
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-4">
                        {payment.status !== PaymentStatus.PAID ? (
                          <button 
                            onClick={() => handleMarkPaid(payment.id)}
                            className="text-indigo-600 hover:text-indigo-900 text-sm font-medium hover:underline"
                          >
                            Mark Paid
                          </button>
                        ) : (
                          <button className="text-gray-400 hover:text-gray-600 flex items-center gap-1 text-sm">
                            <Download size={14} /> Receipt
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} className="px-6 py-8 text-center text-gray-500">
                    {isAdmin ? 'No payment records found.' : 'No transactions yet.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CARD VIEW - Residents Payment Status */}
      {isAdmin && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            👥 Residents Payment Status
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {residents.length > 0 ? (
              residents.map(resident => {
                const paymentInfo = getResidentPaymentInfo(resident.id);
                const roomInfo = getResidentRoomInfo(resident.id);

                return (
                  <div
                    key={resident.id}
                    className={`rounded-lg border-2 p-5 transition hover:shadow-lg cursor-pointer ${getCardColor(paymentInfo.overallStatus)}`}
                    onClick={() => {
                      setSelectedResident(resident);
                      setShowDetailModal(true);
                    }}
                  >
                    {/* Header */}
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{resident.name}</h3>
                        <p className="text-xs opacity-75">ID: {resident.id}</p>
                      </div>
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(paymentInfo.overallStatus)}`}>
                        {getStatusIcon(paymentInfo.overallStatus)}
                        {paymentInfo.overallStatus}
                      </span>
                    </div>

                    {/* Room Info */}
                    {roomInfo && (
                      <div className="bg-white/50 rounded p-2 mb-3 text-sm">
                        <div className="flex items-center gap-2 mb-1">
                          <Home size={14} />
                          <span className="font-medium">Room {roomInfo.roomNumber}, Bed {roomInfo.bedLabel}</span>
                        </div>
                        <p className="text-xs opacity-80">{roomInfo.roomType} - ₹{roomInfo.price.toLocaleString('en-IN')}/month</p>
                      </div>
                    )}

                    {/* Payment Summary */}
                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="opacity-75">Total Collected</span>
                        <span className="font-bold text-green-700">₹{paymentInfo.totalPaid.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="opacity-75">Outstanding</span>
                        <span className="font-bold text-red-700">₹{paymentInfo.totalDue.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="opacity-75">Records</span>
                        <span className="font-bold">{paymentInfo.totalRecords}</span>
                      </div>
                    </div>

                    {/* Latest Payment */}
                    {paymentInfo.latestPayment && (
                      <div className="bg-white/40 rounded p-2 mb-3 text-xs">
                        <p className="font-medium mb-1">Latest Transaction</p>
                        <p>
                          {paymentInfo.latestPayment.month} • ₹{paymentInfo.latestPayment.amount.toLocaleString('en-IN')}
                        </p>
                        <p className="opacity-75">
                          {paymentInfo.latestPayment.status} {paymentInfo.latestPayment.paymentDate && `• ${new Date(paymentInfo.latestPayment.paymentDate).toLocaleDateString('en-IN')}`}
                        </p>
                      </div>
                    )}

                    {/* Contact */}
                    <div className="text-xs opacity-75 border-t pt-2">
                      <p>📞 {resident.phone}</p>
                      <p>✉️ {resident.email}</p>
                    </div>

                    {/* View Details Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedResident(resident);
                        setShowDetailModal(true);
                      }}
                      className="w-full mt-3 px-3 py-2 bg-white/60 hover:bg-white text-sm font-medium rounded transition flex items-center justify-center gap-2"
                    >
                      <Eye size={14} /> View Details
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full text-center py-8 text-gray-500">
                No residents found.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Detailed Modal */}
      {showDetailModal && selectedResident && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedResident.name}</h2>
                <p className="text-sm text-gray-600 mt-1">Resident ID: {selectedResident.id}</p>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Personal Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Personal Information</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600">Age</p>
                    <p className="font-medium">{selectedResident.age}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Gender</p>
                    <p className="font-medium">{selectedResident.gender}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Join Date</p>
                    <p className="font-medium">{new Date(selectedResident.joinDate).toLocaleDateString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Phone</p>
                    <p className="font-medium">{selectedResident.phone}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-600">Email</p>
                    <p className="font-medium">{selectedResident.email}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-600">Address</p>
                    <p className="font-medium">{selectedResident.address}</p>
                  </div>
                </div>
              </div>

              {/* Guardian Info */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-3">Guardian Information</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="col-span-2">
                    <p className="text-blue-600">Name</p>
                    <p className="font-medium text-blue-900">{selectedResident.guardianName}</p>
                  </div>
                  <div>
                    <p className="text-blue-600">Phone</p>
                    <p className="font-medium text-blue-900">{selectedResident.guardianPhone}</p>
                  </div>
                </div>
              </div>

              {/* Room Info */}
              {getResidentRoomInfo(selectedResident.id) && (
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <h3 className="font-semibold text-purple-900 mb-3">Room Details</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {(() => {
                      const room = getResidentRoomInfo(selectedResident.id);
                      return (
                        <>
                          <div>
                            <p className="text-purple-600">Room Number</p>
                            <p className="font-medium text-purple-900">{room?.roomNumber}</p>
                          </div>
                          <div>
                            <p className="text-purple-600">Bed</p>
                            <p className="font-medium text-purple-900">{room?.bedLabel}</p>
                          </div>
                          <div>
                            <p className="text-purple-600">Type</p>
                            <p className="font-medium text-purple-900">{room?.roomType}</p>
                          </div>
                          <div>
                            <p className="text-purple-600">Monthly Rate</p>
                            <p className="font-medium text-purple-900">₹{room?.price.toLocaleString('en-IN')}</p>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* Payment Summary */}
              {(() => {
                const paymentInfo = getResidentPaymentInfo(selectedResident.id);
                return (
                  <div className={`rounded-lg p-4 border-2 ${getCardColor(paymentInfo.overallStatus)}`}>
                    <h3 className="font-semibold mb-3">Payment Summary</h3>
                    <div className="grid grid-cols-3 gap-3 text-center mb-4">
                      <div>
                        <p className="text-sm opacity-75">Total Paid</p>
                        <p className="text-xl font-bold text-green-700">₹{paymentInfo.totalPaid.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-sm opacity-75">Outstanding</p>
                        <p className="text-xl font-bold text-red-700">₹{paymentInfo.totalDue.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-sm opacity-75">Records</p>
                        <p className="text-xl font-bold">{paymentInfo.totalRecords}</p>
                      </div>
                    </div>

                    {/* Payment History */}
                    <div>
                      <p className="font-semibold text-sm mb-2">Payment History</p>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {paymentInfo.paymentHistory.length > 0 ? (
                          paymentInfo.paymentHistory.map((payment, idx) => (
                            <div key={idx} className="bg-white/60 rounded p-2 text-sm">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="font-medium">{payment.month}</p>
                                  <p className="text-xs opacity-75">₹{payment.amount.toLocaleString('en-IN')} • {payment.mode || 'N/A'}</p>
                                </div>
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status as any)}`}>
                                  {getStatusIcon(payment.status as any)}
                                  {payment.status}
                                </span>
                              </div>
                              {payment.paymentDate && (
                                <p className="text-xs opacity-50 mt-1">
                                  Paid: {new Date(payment.paymentDate).toLocaleDateString('en-IN')}
                                </p>
                              )}
                            </div>
                          ))
                        ) : (
                          <p className="text-xs text-gray-500">No payment records</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Admin Payment Record Modal */}
      {isAdmin && isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Add Payment Record</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Resident</label>
                <select 
                  className="w-full border border-gray-200 p-2 rounded mt-1"
                  value={newPayment.residentId}
                  onChange={e => setNewPayment({...newPayment, residentId: e.target.value})}
                >
                  <option value="">Select Resident</option>
                  {residents.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Month</label>
                <input 
                  type="month" 
                  className="w-full border border-gray-200 p-2 rounded mt-1" 
                  value={newPayment.month} 
                  onChange={e => setNewPayment({...newPayment, month: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Amount (₹)</label>
                <input 
                  type="number" 
                  className="w-full border border-gray-200 p-2 rounded mt-1" 
                  value={newPayment.amount} 
                  onChange={e => setNewPayment({...newPayment, amount: Number(e.target.value)})} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select 
                  className="w-full border border-gray-200 p-2 rounded mt-1" 
                  value={newPayment.status} 
                  onChange={e => setNewPayment({...newPayment, status: e.target.value as PaymentStatus})}
                >
                  <option value={PaymentStatus.DUE}>Due</option>
                  <option value={PaymentStatus.PAID}>Paid</option>
                  <option value={PaymentStatus.OVERDUE}>Overdue</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Payment Mode</label>
                <select 
                  className="w-full border border-gray-200 p-2 rounded mt-1" 
                  value={newPayment.mode} 
                  onChange={e => setNewPayment({...newPayment, mode: e.target.value as any})}
                >
                  <option value="Cash">Cash</option>
                  <option value="Online">Online</option>
                  <option value="Cheque">Cheque</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Transaction ID (Optional)</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-200 p-2 rounded mt-1" 
                  placeholder="For online/UPI payments"
                  value={newPayment.transactionId} 
                  onChange={e => setNewPayment({...newPayment, transactionId: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Remarks (Optional)</label>
                <textarea 
                  className="w-full border border-gray-200 p-2 rounded mt-1 resize-none" 
                  rows={3}
                  placeholder="Any additional notes"
                  value={newPayment.remarks} 
                  onChange={e => setNewPayment({...newPayment, remarks: e.target.value})} 
                />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }} 
                className="flex-1 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddPaymentRecord} 
                className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
              >
                Save Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payments;
