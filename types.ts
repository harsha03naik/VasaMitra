export enum Role {
  ADMIN = 'admin',
  RESIDENT = 'resident',
  STAFF = 'staff',
  SECURITY = 'security',
}

export enum RoomType {
  AC = 'AC',
  NON_AC = 'Non-AC',
}

export enum ComplaintStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
}

export enum PaymentStatus {
  PAID = 'Paid',
  DUE = 'Due',
  OVERDUE = 'Overdue',
}

export enum LeaveStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
}

export interface Branch {
  id: string;
  name: string;
  address: string;
}

export interface Bed {
  id: string;
  label: string; // e.g., "A", "B"
  isOccupied: boolean;
  residentId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  residentId?: string;
  staffId?: string; // New: Link user to staff profile
  branchId?: string; 
}

export interface Room {
  id: string;
  branchId: string;
  roomNumber: string;
  type: RoomType;
  beds: Bed[]; 
  pricePerMonth: number;
}

export interface Resident {
  id: string;
  branchId: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  roomId?: string; 
  bedId?: string; 
  joinDate: string;
  guardianName: string;
  guardianPhone: string;
  address: string;
}

export interface Staff {
  id: string;
  branchId: string;
  name: string;
  email: string;
  phone: string;
  role: 'Housekeeping' | 'Electrician' | 'Plumber' | 'Security' | 'General';
  status: 'Active' | 'Inactive';
  joinDate: string;
}

export interface Payment {
  id: string;
  branchId: string;
  residentId: string;
  residentName: string;
  amount: number;
  month: string; // YYYY-MM
  status: PaymentStatus;
  paymentDate?: string;
  mode?: 'Cash' | 'Online' | 'Cheque' | 'UPI';
  transactionId?: string; // For online payments
  remarks?: string; // Admin remarks
}

export interface Complaint {
  id: string;
  branchId: string;
  residentId: string;
  residentName: string;
  title: string;
  description: string;
  category: 'Water' | 'Electricity' | 'General' | 'Other';
  priority: 'Low' | 'Medium' | 'High';
  status: ComplaintStatus;
  createdAt: string;
  adminReply?: string;
  assignedStaffId?: string; // New: Assigned staff member
  assignedStaffName?: string; // New: Helper for display
}

export interface Visitor {
  id: string;
  branchId: string;
  visitorName: string;
  phone: string;
  residentId: string;
  residentName: string;
  timeIn: string;
  timeOut?: string;
  purpose: string;
}

export interface Notice {
  id: string;
  branchId: string;
  title: string;
  content: string;
  date: string;
  type: 'General' | 'Event' | 'Maintenance';
}

export interface LeaveRequest {
  id: string;
  branchId: string;
  residentId: string;
  residentName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
}

export interface DashboardStats {
  totalRooms: number;
  availableBeds: number;
  totalResidents: number;
  pendingComplaints: number;
  pendingPaymentsAmount: number;
  todaysVisitors: number;
  // Resident specific
  myDueAmount?: number;
  myOpenComplaints?: number;
  // Staff specific
  myPendingTasks?: number;
}