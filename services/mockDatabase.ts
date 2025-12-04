import { Room, Resident, Payment, Complaint, Visitor, RoomType, PaymentStatus, ComplaintStatus, DashboardStats, Branch, Notice, LeaveRequest, LeaveStatus, Staff, Role } from '../types';

// Initial Branches
const INITIAL_BRANCHES: Branch[] = [
  { id: 'b1', name: 'Delhi Central Hostel', address: '123 Connaught Place, New Delhi' },
  { id: 'b2', name: 'Mumbai Riverside Hostel', address: '456 Marine Drive, Mumbai' },
  { id: 'b3', name: 'Bangalore Tech Hostel', address: '789 Indiranagar, Bangalore' },
  { id: 'b4', name: 'Hyderabad Student Hub', address: '321 Banjara Hills, Hyderabad' },
];

// Initial Staff
const INITIAL_STAFF: Staff[] = [
  { id: 's1', branchId: 'b1', name: 'Narayan Reddy', email: 'narayan@example.com', phone: '9876543001', role: 'Electrician', status: 'Active', joinDate: '2023-01-15' },
  { id: 's2', branchId: 'b1', name: 'Suresh Rao', email: 'suresh@example.com', phone: '9876543002', role: 'Plumber', status: 'Active', joinDate: '2023-02-20' },
  { id: 's3', branchId: 'b1', name: 'Ravi Kumar', email: 'ravi@example.com', phone: '9876543003', role: 'Housekeeping', status: 'Active', joinDate: '2023-03-10' },
  { id: 's4', branchId: 'b2', name: 'Manjunath', email: 'manjunath@example.com', phone: '9876543004', role: 'Security', status: 'Active', joinDate: '2023-04-05' },
  { id: 's5', branchId: 'b2', name: 'Vikram Singh', email: 'vikram@example.com', phone: '9876543005', role: 'Electrician', status: 'Active', joinDate: '2023-05-12' },
  { id: 's6', branchId: 'b2', name: 'Priya Nair', email: 'priya@example.com', phone: '9876543006', role: 'Housekeeping', status: 'Active', joinDate: '2023-06-08' },
  { id: 's7', branchId: 'b3', name: 'Rajesh Gowda', email: 'rajesh@example.com', phone: '9876543007', role: 'Plumber', status: 'Active', joinDate: '2023-07-20' },
  { id: 's8', branchId: 'b3', name: 'Anita Desai', email: 'anita@example.com', phone: '9876543008', role: 'Housekeeping', status: 'Active', joinDate: '2023-08-15' },
  { id: 's9', branchId: 'b4', name: 'Karthik Rao', email: 'karthik@example.com', phone: '9876543009', role: 'Security', status: 'Active', joinDate: '2023-09-10' },
  { id: 's10', branchId: 'b4', name: 'Sanjana Devi', email: 'sanjana@example.com', phone: '9876543010', role: 'Housekeeping', status: 'Active', joinDate: '2023-10-05' },
];

// Initial Rooms with Beds
const INITIAL_ROOMS: Room[] = [
  // Branch B1 - Delhi Central Hostel (10 rooms)
  { id: '101', branchId: 'b1', roomNumber: '101', type: RoomType.AC, pricePerMonth: 15000, beds: [{ id: '101-A', label: 'A', isOccupied: true, residentId: 'r1' }, { id: '101-B', label: 'B', isOccupied: true, residentId: 'r2' }] },
  { id: '102', branchId: 'b1', roomNumber: '102', type: RoomType.AC, pricePerMonth: 15000, beds: [{ id: '102-A', label: 'A', isOccupied: true, residentId: 'r3' }, { id: '102-B', label: 'B', isOccupied: false }] },
  { id: '103', branchId: 'b1', roomNumber: '103', type: RoomType.NON_AC, pricePerMonth: 10000, beds: [{ id: '103-A', label: 'A', isOccupied: true, residentId: 'r4' }, { id: '103-B', label: 'B', isOccupied: true, residentId: 'r5' }, { id: '103-C', label: 'C', isOccupied: false }] },
  { id: '104', branchId: 'b1', roomNumber: '104', type: RoomType.NON_AC, pricePerMonth: 10000, beds: [{ id: '104-A', label: 'A', isOccupied: true, residentId: 'r6' }, { id: '104-B', label: 'B', isOccupied: false }, { id: '104-C', label: 'C', isOccupied: false }] },
  { id: '105', branchId: 'b1', roomNumber: '105', type: RoomType.AC, pricePerMonth: 15000, beds: [{ id: '105-A', label: 'A', isOccupied: true, residentId: 'r7' }, { id: '105-B', label: 'B', isOccupied: true, residentId: 'r8' }] },
  { id: '201', branchId: 'b1', roomNumber: '201', type: RoomType.AC, pricePerMonth: 15000, beds: [{ id: '201-A', label: 'A', isOccupied: true, residentId: 'r9' }, { id: '201-B', label: 'B', isOccupied: false }] },
  { id: '202', branchId: 'b1', roomNumber: '202', type: RoomType.NON_AC, pricePerMonth: 10000, beds: [{ id: '202-A', label: 'A', isOccupied: true, residentId: 'r10' }, { id: '202-B', label: 'B', isOccupied: true, residentId: 'r11' }, { id: '202-C', label: 'C', isOccupied: true, residentId: 'r12' }] },
  { id: '203', branchId: 'b1', roomNumber: '203', type: RoomType.NON_AC, pricePerMonth: 10000, beds: [{ id: '203-A', label: 'A', isOccupied: true, residentId: 'r13' }, { id: '203-B', label: 'B', isOccupied: false }, { id: '203-C', label: 'C', isOccupied: false }] },
  { id: '204', branchId: 'b1', roomNumber: '204', type: RoomType.AC, pricePerMonth: 15000, beds: [{ id: '204-A', label: 'A', isOccupied: false }, { id: '204-B', label: 'B', isOccupied: false }] },
  { id: '205', branchId: 'b1', roomNumber: '205', type: RoomType.NON_AC, pricePerMonth: 10000, beds: [{ id: '205-A', label: 'A', isOccupied: false }, { id: '205-B', label: 'B', isOccupied: false }, { id: '205-C', label: 'C', isOccupied: false }] },
  
  // Branch B2 - Mumbai Riverside Hostel (12 rooms)
  { id: '301', branchId: 'b2', roomNumber: '301', type: RoomType.AC, pricePerMonth: 14000, beds: [{ id: '301-A', label: 'A', isOccupied: true, residentId: 'r14' }, { id: '301-B', label: 'B', isOccupied: true, residentId: 'r15' }] },
  { id: '302', branchId: 'b2', roomNumber: '302', type: RoomType.AC, pricePerMonth: 14000, beds: [{ id: '302-A', label: 'A', isOccupied: true, residentId: 'r16' }, { id: '302-B', label: 'B', isOccupied: false }] },
  { id: '303', branchId: 'b2', roomNumber: '303', type: RoomType.NON_AC, pricePerMonth: 9000, beds: [{ id: '303-A', label: 'A', isOccupied: true, residentId: 'r17' }, { id: '303-B', label: 'B', isOccupied: true, residentId: 'r18' }, { id: '303-C', label: 'C', isOccupied: false }] },
  { id: '304', branchId: 'b2', roomNumber: '304', type: RoomType.NON_AC, pricePerMonth: 9000, beds: [{ id: '304-A', label: 'A', isOccupied: true, residentId: 'r19' }, { id: '304-B', label: 'B', isOccupied: true, residentId: 'r20' }, { id: '304-C', label: 'C', isOccupied: true, residentId: 'r21' }] },
  { id: '305', branchId: 'b2', roomNumber: '305', type: RoomType.AC, pricePerMonth: 14000, beds: [{ id: '305-A', label: 'A', isOccupied: true, residentId: 'r22' }, { id: '305-B', label: 'B', isOccupied: false }] },
  { id: '401', branchId: 'b2', roomNumber: '401', type: RoomType.AC, pricePerMonth: 14000, beds: [{ id: '401-A', label: 'A', isOccupied: true, residentId: 'r23' }, { id: '401-B', label: 'B', isOccupied: true, residentId: 'r24' }] },
  { id: '402', branchId: 'b2', roomNumber: '402', type: RoomType.NON_AC, pricePerMonth: 9000, beds: [{ id: '402-A', label: 'A', isOccupied: true, residentId: 'r25' }, { id: '402-B', label: 'B', isOccupied: false }, { id: '402-C', label: 'C', isOccupied: false }] },
  { id: '403', branchId: 'b2', roomNumber: '403', type: RoomType.NON_AC, pricePerMonth: 9000, beds: [{ id: '403-A', label: 'A', isOccupied: false }, { id: '403-B', label: 'B', isOccupied: false }, { id: '403-C', label: 'C', isOccupied: false }] },
  { id: '404', branchId: 'b2', roomNumber: '404', type: RoomType.AC, pricePerMonth: 14000, beds: [{ id: '404-A', label: 'A', isOccupied: false }, { id: '404-B', label: 'B', isOccupied: false }] },
  { id: '405', branchId: 'b2', roomNumber: '405', type: RoomType.NON_AC, pricePerMonth: 9000, beds: [{ id: '405-A', label: 'A', isOccupied: true, residentId: 'r26' }, { id: '405-B', label: 'B', isOccupied: true, residentId: 'r27' }, { id: '405-C', label: 'C', isOccupied: false }] },
  { id: '406', branchId: 'b2', roomNumber: '406', type: RoomType.AC, pricePerMonth: 14000, beds: [{ id: '406-A', label: 'A', isOccupied: true, residentId: 'r28' }, { id: '406-B', label: 'B', isOccupied: false }] },
  
  // Branch B3 - Bangalore Tech Hostel (8 rooms)
  { id: '501', branchId: 'b3', roomNumber: '501', type: RoomType.AC, pricePerMonth: 16000, beds: [{ id: '501-A', label: 'A', isOccupied: true, residentId: 'r29' }, { id: '501-B', label: 'B', isOccupied: true, residentId: 'r30' }] },
  { id: '502', branchId: 'b3', roomNumber: '502', type: RoomType.AC, pricePerMonth: 16000, beds: [{ id: '502-A', label: 'A', isOccupied: true, residentId: 'r31' }, { id: '502-B', label: 'B', isOccupied: false }] },
  { id: '503', branchId: 'b3', roomNumber: '503', type: RoomType.NON_AC, pricePerMonth: 11000, beds: [{ id: '503-A', label: 'A', isOccupied: true, residentId: 'r32' }, { id: '503-B', label: 'B', isOccupied: true, residentId: 'r33' }, { id: '503-C', label: 'C', isOccupied: false }] },
  { id: '504', branchId: 'b3', roomNumber: '504', type: RoomType.NON_AC, pricePerMonth: 11000, beds: [{ id: '504-A', label: 'A', isOccupied: true, residentId: 'r34' }, { id: '504-B', label: 'B', isOccupied: true, residentId: 'r35' }, { id: '504-C', label: 'C', isOccupied: true, residentId: 'r36' }] },
  { id: '505', branchId: 'b3', roomNumber: '505', type: RoomType.AC, pricePerMonth: 16000, beds: [{ id: '505-A', label: 'A', isOccupied: true, residentId: 'r37' }, { id: '505-B', label: 'B', isOccupied: false }] },
  { id: '601', branchId: 'b3', roomNumber: '601', type: RoomType.AC, pricePerMonth: 16000, beds: [{ id: '601-A', label: 'A', isOccupied: true, residentId: 'r38' }, { id: '601-B', label: 'B', isOccupied: true, residentId: 'r39' }] },
  { id: '602', branchId: 'b3', roomNumber: '602', type: RoomType.NON_AC, pricePerMonth: 11000, beds: [{ id: '602-A', label: 'A', isOccupied: true, residentId: 'r40' }, { id: '602-B', label: 'B', isOccupied: false }, { id: '602-C', label: 'C', isOccupied: false }] },
  { id: '603', branchId: 'b3', roomNumber: '603', type: RoomType.AC, pricePerMonth: 16000, beds: [{ id: '603-A', label: 'A', isOccupied: false }, { id: '603-B', label: 'B', isOccupied: false }] },
  
  // Branch B4 - Hyderabad Student Hub (10 rooms)
  { id: '701', branchId: 'b4', roomNumber: '701', type: RoomType.AC, pricePerMonth: 13000, beds: [{ id: '701-A', label: 'A', isOccupied: true, residentId: 'r41' }, { id: '701-B', label: 'B', isOccupied: true, residentId: 'r42' }] },
  { id: '702', branchId: 'b4', roomNumber: '702', type: RoomType.AC, pricePerMonth: 13000, beds: [{ id: '702-A', label: 'A', isOccupied: true, residentId: 'r43' }, { id: '702-B', label: 'B', isOccupied: false }] },
  { id: '703', branchId: 'b4', roomNumber: '703', type: RoomType.NON_AC, pricePerMonth: 8500, beds: [{ id: '703-A', label: 'A', isOccupied: true, residentId: 'r44' }, { id: '703-B', label: 'B', isOccupied: true, residentId: 'r45' }, { id: '703-C', label: 'C', isOccupied: true, residentId: 'r46' }] },
  { id: '704', branchId: 'b4', roomNumber: '704', type: RoomType.NON_AC, pricePerMonth: 8500, beds: [{ id: '704-A', label: 'A', isOccupied: true, residentId: 'r47' }, { id: '704-B', label: 'B', isOccupied: true, residentId: 'r48' }, { id: '704-C', label: 'C', isOccupied: false }] },
  { id: '705', branchId: 'b4', roomNumber: '705', type: RoomType.AC, pricePerMonth: 13000, beds: [{ id: '705-A', label: 'A', isOccupied: true, residentId: 'r49' }, { id: '705-B', label: 'B', isOccupied: false }] },
  { id: '801', branchId: 'b4', roomNumber: '801', type: RoomType.AC, pricePerMonth: 13000, beds: [{ id: '801-A', label: 'A', isOccupied: true, residentId: 'r50' }, { id: '801-B', label: 'B', isOccupied: true, residentId: 'r51' }] },
  { id: '802', branchId: 'b4', roomNumber: '802', type: RoomType.NON_AC, pricePerMonth: 8500, beds: [{ id: '802-A', label: 'A', isOccupied: true, residentId: 'r52' }, { id: '802-B', label: 'B', isOccupied: true, residentId: 'r53' }, { id: '802-C', label: 'C', isOccupied: false }] },
  { id: '803', branchId: 'b4', roomNumber: '803', type: RoomType.NON_AC, pricePerMonth: 8500, beds: [{ id: '803-A', label: 'A', isOccupied: false }, { id: '803-B', label: 'B', isOccupied: false }, { id: '803-C', label: 'C', isOccupied: false }] },
  { id: '804', branchId: 'b4', roomNumber: '804', type: RoomType.AC, pricePerMonth: 13000, beds: [{ id: '804-A', label: 'A', isOccupied: false }, { id: '804-B', label: 'B', isOccupied: false }] },
];

const INITIAL_RESIDENTS: Resident[] = [
  // Branch B1 - Delhi Central Hostel (13 residents)
  { id: 'r1', branchId: 'b1', name: 'Riya Sharma', email: 'riya.sharma@email.com', phone: '9876543210', age: 20, gender: 'Female', roomId: '101', bedId: '101-A', joinDate: '2023-09-15', guardianName: 'Rajesh Sharma', guardianPhone: '9876543200', address: '123 Lajpat Nagar, Delhi' },
  { id: 'r2', branchId: 'b1', name: 'Arjun Gowda', email: 'arjun.gowda@email.com', phone: '9876543211', age: 21, gender: 'Male', roomId: '101', bedId: '101-B', joinDate: '2023-08-20', guardianName: 'Gopal Gowda', guardianPhone: '9876543201', address: '456 Karol Bagh, Delhi' },
  { id: 'r3', branchId: 'b1', name: 'Nisha Reddy', email: 'nisha.reddy@email.com', phone: '9876543212', age: 19, gender: 'Female', roomId: '102', bedId: '102-A', joinDate: '2023-07-10', guardianName: 'Venkatesh Reddy', guardianPhone: '9876543202', address: '789 Dwarka, Delhi' },
  { id: 'r4', branchId: 'b1', name: 'Karthik Menon', email: 'karthik.menon@email.com', phone: '9876543213', age: 22, gender: 'Male', roomId: '103', bedId: '103-A', joinDate: '2023-10-01', guardianName: 'Mohan Menon', guardianPhone: '9876543203', address: '321 Rohini, Delhi' },
  { id: 'r5', branchId: 'b1', name: 'Sneha Desai', email: 'sneha.desai@email.com', phone: '9876543214', age: 20, gender: 'Female', roomId: '103', bedId: '103-B', joinDate: '2023-09-01', guardianName: 'Prakash Desai', guardianPhone: '9876543204', address: '654 Noida, Delhi' },
  { id: 'r6', branchId: 'b1', name: 'Aditya Kumar', email: 'aditya.kumar@email.com', phone: '9876543215', age: 21, gender: 'Male', roomId: '104', bedId: '104-A', joinDate: '2023-08-15', guardianName: 'Suresh Kumar', guardianPhone: '9876543205', address: '987 Gurgaon, Delhi' },
  { id: 'r7', branchId: 'b1', name: 'Divya Nair', email: 'divya.nair@email.com', phone: '9876543216', age: 20, gender: 'Female', roomId: '105', bedId: '105-A', joinDate: '2023-09-20', guardianName: 'Vikram Nair', guardianPhone: '9876543206', address: '147 Pitampura, Delhi' },
  { id: 'r8', branchId: 'b1', name: 'Rajesh Rao', email: 'rajesh.rao@email.com', phone: '9876543217', age: 23, gender: 'Male', roomId: '105', bedId: '105-B', joinDate: '2023-10-05', guardianName: 'Ramesh Rao', guardianPhone: '9876543207', address: '258 Indirapuram, Delhi' },
  { id: 'r9', branchId: 'b1', name: 'Priya Singh', email: 'priya.singh@email.com', phone: '9876543218', age: 19, gender: 'Female', roomId: '201', bedId: '201-A', joinDate: '2023-09-10', guardianName: 'Virender Singh', guardianPhone: '9876543208', address: '369 South Delhi, Delhi' },
  { id: 'r10', branchId: 'b1', name: 'Vikram Patel', email: 'vikram.patel@email.com', phone: '9876543219', age: 21, gender: 'Male', roomId: '202', bedId: '202-A', joinDate: '2023-08-25', guardianName: 'Mukesh Patel', guardianPhone: '9876543209', address: '741 East Delhi, Delhi' },
  { id: 'r11', branchId: 'b1', name: 'Anjali Verma', email: 'anjali.verma@email.com', phone: '9876543220', age: 20, gender: 'Female', roomId: '202', bedId: '202-B', joinDate: '2023-07-30', guardianName: 'Arun Verma', guardianPhone: '9876543210', address: '852 North Delhi, Delhi' },
  { id: 'r12', branchId: 'b1', name: 'Rohan Dutt', email: 'rohan.dutt@email.com', phone: '9876543221', age: 22, gender: 'Male', roomId: '202', bedId: '202-C', joinDate: '2023-09-05', guardianName: 'Sanjay Dutt', guardianPhone: '9876543211', address: '963 West Delhi, Delhi' },
  { id: 'r13', branchId: 'b1', name: 'Meera Chopra', email: 'meera.chopra@email.com', phone: '9876543222', age: 21, gender: 'Female', roomId: '203', bedId: '203-A', joinDate: '2023-08-12', guardianName: 'Rajiv Chopra', guardianPhone: '9876543212', address: '159 Central Delhi, Delhi' },
  
  // Branch B2 - Mumbai Riverside Hostel (15 residents)
  { id: 'r14', branchId: 'b2', name: 'Priya Gupta', email: 'priya.gupta@email.com', phone: '9876543223', age: 20, gender: 'Female', roomId: '301', bedId: '301-A', joinDate: '2023-09-15', guardianName: 'Sanjay Gupta', guardianPhone: '9876543213', address: '123 Bandra, Mumbai' },
  { id: 'r15', branchId: 'b2', name: 'Ashok Sharma', email: 'ashok.sharma@email.com', phone: '9876543224', age: 22, gender: 'Male', roomId: '301', bedId: '301-B', joinDate: '2023-08-20', guardianName: 'Ramesh Sharma', guardianPhone: '9876543214', address: '456 Andheri, Mumbai' },
  { id: 'r16', branchId: 'b2', name: 'Kavya Malhotra', email: 'kavya.malhotra@email.com', phone: '9876543225', age: 19, gender: 'Female', roomId: '302', bedId: '302-A', joinDate: '2023-07-25', guardianName: 'Rajesh Malhotra', guardianPhone: '9876543215', address: '789 Thane, Mumbai' },
  { id: 'r17', branchId: 'b2', name: 'Nikhil Joshi', email: 'nikhil.joshi@email.com', phone: '9876543226', age: 21, gender: 'Male', roomId: '303', bedId: '303-A', joinDate: '2023-10-01', guardianName: 'Prakash Joshi', guardianPhone: '9876543216', address: '321 Navi Mumbai, Mumbai' },
  { id: 'r18', branchId: 'b2', name: 'Sneha Bhatt', email: 'sneha.bhatt@email.com', phone: '9876543227', age: 20, gender: 'Female', roomId: '303', bedId: '303-B', joinDate: '2023-09-01', guardianName: 'Mahesh Bhatt', guardianPhone: '9876543217', address: '654 Powai, Mumbai' },
  { id: 'r19', branchId: 'b2', name: 'Arjun Desai', email: 'arjun.desai@email.com', phone: '9876543228', age: 22, gender: 'Male', roomId: '304', bedId: '304-A', joinDate: '2023-08-10', guardianName: 'Anil Desai', guardianPhone: '9876543218', address: '987 Dombivali, Mumbai' },
  { id: 'r20', branchId: 'b2', name: 'Sakshi Tiwari', email: 'sakshi.tiwari@email.com', phone: '9876543229', age: 19, gender: 'Female', roomId: '304', bedId: '304-B', joinDate: '2023-08-25', guardianName: 'Rajendra Tiwari', guardianPhone: '9876543219', address: '147 Panvel, Mumbai' },
  { id: 'r21', branchId: 'b2', name: 'Varun Chawla', email: 'varun.chawla@email.com', phone: '9876543230', age: 21, gender: 'Male', roomId: '304', bedId: '304-C', joinDate: '2023-09-05', guardianName: 'Vivek Chawla', guardianPhone: '9876543220', address: '258 Kalyan, Mumbai' },
  { id: 'r22', branchId: 'b2', name: 'Neha Rao', email: 'neha.rao@email.com', phone: '9876543231', age: 20, gender: 'Female', roomId: '305', bedId: '305-A', joinDate: '2023-07-20', guardianName: 'Srinivas Rao', guardianPhone: '9876543221', address: '369 Vasai, Mumbai' },
  { id: 'r23', branchId: 'b2', name: 'Rohan Menon', email: 'rohan.menon@email.com', phone: '9876543232', age: 23, gender: 'Male', roomId: '401', bedId: '401-A', joinDate: '2023-09-12', guardianName: 'Suresh Menon', guardianPhone: '9876543222', address: '741 Mira Road, Mumbai' },
  { id: 'r24', branchId: 'b2', name: 'Diya Shenoy', email: 'diya.shenoy@email.com', phone: '9876543233', age: 21, gender: 'Female', roomId: '401', bedId: '401-B', joinDate: '2023-08-18', guardianName: 'Shankar Shenoy', guardianPhone: '9876543223', address: '852 Borivali, Mumbai' },
  { id: 'r25', branchId: 'b2', name: 'Karan Verma', email: 'karan.verma@email.com', phone: '9876543234', age: 20, gender: 'Male', roomId: '402', bedId: '402-A', joinDate: '2023-10-03', guardianName: 'Ashok Verma', guardianPhone: '9876543224', address: '963 Virar, Mumbai' },
  { id: 'r26', branchId: 'b2', name: 'Pooja Kadam', email: 'pooja.kadam@email.com', phone: '9876543235', age: 19, gender: 'Female', roomId: '405', bedId: '405-A', joinDate: '2023-07-28', guardianName: 'Sudhir Kadam', guardianPhone: '9876543225', address: '147 Khopoli, Mumbai' },
  { id: 'r27', branchId: 'b2', name: 'Aman Kulkarni', email: 'aman.kulkarni@email.com', phone: '9876543236', age: 22, gender: 'Male', roomId: '405', bedId: '405-B', joinDate: '2023-09-08', guardianName: 'Anand Kulkarni', guardianPhone: '9876543226', address: '258 Uran, Mumbai' },
  { id: 'r28', branchId: 'b2', name: 'Radhika Iyer', email: 'radhika.iyer@email.com', phone: '9876543237', age: 20, gender: 'Female', roomId: '406', bedId: '406-A', joinDate: '2023-08-22', guardianName: 'Chandrasekhar Iyer', guardianPhone: '9876543227', address: '369 Pen, Mumbai' },
  
  // Branch B3 - Bangalore Tech Hostel (12 residents)
  { id: 'r29', branchId: 'b3', name: 'Ananya Singh', email: 'ananya.singh@email.com', phone: '9876543238', age: 21, gender: 'Female', roomId: '501', bedId: '501-A', joinDate: '2023-09-10', guardianName: 'Rajendra Singh', guardianPhone: '9876543228', address: '123 Indiranagar, Bangalore' },
  { id: 'r30', branchId: 'b3', name: 'Arun Kumar', email: 'arun.kumar@email.com', phone: '9876543239', age: 22, gender: 'Male', roomId: '501', bedId: '501-B', joinDate: '2023-08-15', guardianName: 'Venkatesh Kumar', guardianPhone: '9876543229', address: '456 Koramangala, Bangalore' },
  { id: 'r31', branchId: 'b3', name: 'Hema Desai', email: 'hema.desai@email.com', phone: '9876543240', age: 20, gender: 'Female', roomId: '502', bedId: '502-A', joinDate: '2023-07-30', guardianName: 'Prakash Desai', guardianPhone: '9876543230', address: '789 Whitefield, Bangalore' },
  { id: 'r32', branchId: 'b3', name: 'Sanjay Nair', email: 'sanjay.nair@email.com', phone: '9876543241', age: 21, gender: 'Male', roomId: '503', bedId: '503-A', joinDate: '2023-10-02', guardianName: 'Madhav Nair', guardianPhone: '9876543231', address: '321 Marathahalli, Bangalore' },
  { id: 'r33', branchId: 'b3', name: 'Riya Reddy', email: 'riya.reddy@email.com', phone: '9876543242', age: 19, gender: 'Female', roomId: '503', bedId: '503-B', joinDate: '2023-09-07', guardianName: 'Suresh Reddy', guardianPhone: '9876543232', address: '654 Jayanagar, Bangalore' },
  { id: 'r34', branchId: 'b3', name: 'Vikram Rao', email: 'vikram.rao@email.com', phone: '9876543243', age: 23, gender: 'Male', roomId: '504', bedId: '504-A', joinDate: '2023-08-20', guardianName: 'Ramesh Rao', guardianPhone: '9876543233', address: '987 HSR Layout, Bangalore' },
  { id: 'r35', branchId: 'b3', name: 'Shreya Sharma', email: 'shreya.sharma@email.com', phone: '9876543244', age: 20, gender: 'Female', roomId: '504', bedId: '504-B', joinDate: '2023-09-14', guardianName: 'Rajesh Sharma', guardianPhone: '9876543234', address: '147 Hebbal, Bangalore' },
  { id: 'r36', branchId: 'b3', name: 'Nitin Patel', email: 'nitin.patel@email.com', phone: '9876543245', age: 21, gender: 'Male', roomId: '504', bedId: '504-C', joinDate: '2023-07-25', guardianName: 'Mukesh Patel', guardianPhone: '9876543235', address: '258 Yelahanka, Bangalore' },
  { id: 'r37', branchId: 'b3', name: 'Pooja Sharma', email: 'pooja.sharma@email.com', phone: '9876543246', age: 19, gender: 'Female', roomId: '505', bedId: '505-A', joinDate: '2023-08-30', guardianName: 'Arun Sharma', guardianPhone: '9876543236', address: '369 Banasavangadi, Bangalore' },
  { id: 'r38', branchId: 'b3', name: 'Arjun Singh', email: 'arjun.singh@email.com', phone: '9876543247', age: 22, gender: 'Male', roomId: '601', bedId: '601-A', joinDate: '2023-09-20', guardianName: 'Harendra Singh', guardianPhone: '9876543237', address: '741 Subramanyapura, Bangalore' },
  { id: 'r39', branchId: 'b3', name: 'Divya Singh', email: 'divya.singh@email.com', phone: '9876543248', age: 20, gender: 'Female', roomId: '601', bedId: '601-B', joinDate: '2023-08-05', guardianName: 'Sanjay Singh', guardianPhone: '9876543238', address: '852 Bommanahalli, Bangalore' },
  { id: 'r40', branchId: 'b3', name: 'Rakesh Verma', email: 'rakesh.verma@email.com', phone: '9876543249', age: 21, gender: 'Male', roomId: '602', bedId: '602-A', joinDate: '2023-10-08', guardianName: 'Arvind Verma', guardianPhone: '9876543239', address: '963 Ramamurthy Nagar, Bangalore' },
  
  // Branch B4 - Hyderabad Student Hub (13 residents)
  { id: 'r41', branchId: 'b4', name: 'Sana Khan', email: 'sana.khan@email.com', phone: '9876543250', age: 20, gender: 'Female', roomId: '701', bedId: '701-A', joinDate: '2023-09-12', guardianName: 'Ahmed Khan', guardianPhone: '9876543240', address: '123 Hitech City, Hyderabad' },
  { id: 'r42', branchId: 'b4', name: 'Akshay Pandey', email: 'akshay.pandey@email.com', phone: '9876543251', age: 21, gender: 'Male', roomId: '701', bedId: '701-B', joinDate: '2023-08-18', guardianName: 'Ashok Pandey', guardianPhone: '9876543241', address: '456 Banjara Hills, Hyderabad' },
  { id: 'r43', branchId: 'b4', name: 'Shruti Prabhu', email: 'shruti.prabhu@email.com', phone: '9876543252', age: 19, gender: 'Female', roomId: '702', bedId: '702-A', joinDate: '2023-07-28', guardianName: 'Sudhir Prabhu', guardianPhone: '9876543242', address: '789 Jubilee Hills, Hyderabad' },
  { id: 'r44', branchId: 'b4', name: 'Rohan Sharma', email: 'rohan.sharma@email.com', phone: '9876543253', age: 22, gender: 'Male', roomId: '703', bedId: '703-A', joinDate: '2023-10-01', guardianName: 'Rajesh Sharma', guardianPhone: '9876543243', address: '321 Madhapur, Hyderabad' },
  { id: 'r45', branchId: 'b4', name: 'Isha Chopra', email: 'isha.chopra@email.com', phone: '9876543254', age: 20, gender: 'Female', roomId: '703', bedId: '703-B', joinDate: '2023-09-05', guardianName: 'Rajiv Chopra', guardianPhone: '9876543244', address: '654 Gachibowli, Hyderabad' },
  { id: 'r46', branchId: 'b4', name: 'Aditya Reddy', email: 'aditya.reddy@email.com', phone: '9876543255', age: 21, gender: 'Male', roomId: '703', bedId: '703-C', joinDate: '2023-08-22', guardianName: 'Suresh Reddy', guardianPhone: '9876543245', address: '987 Secunderabad, Hyderabad' },
  { id: 'r47', branchId: 'b4', name: 'Neha Gupta', email: 'neha.gupta@email.com', phone: '9876543256', age: 19, gender: 'Female', roomId: '704', bedId: '704-A', joinDate: '2023-09-10', guardianName: 'Sanjay Gupta', guardianPhone: '9876543246', address: '147 Kukatpally, Hyderabad' },
  { id: 'r48', branchId: 'b4', name: 'Harsh Verma', email: 'harsh.verma@email.com', phone: '9876543257', age: 23, gender: 'Male', roomId: '704', bedId: '704-B', joinDate: '2023-08-16', guardianName: 'Arvind Verma', guardianPhone: '9876543247', address: '258 Charminar, Hyderabad' },
  { id: 'r49', branchId: 'b4', name: 'Priya Nair', email: 'priya.nair@email.com', phone: '9876543258', age: 20, gender: 'Female', roomId: '705', bedId: '705-A', joinDate: '2023-07-20', guardianName: 'Vikram Nair', guardianPhone: '9876543248', address: '369 Abids, Hyderabad' },
  { id: 'r50', branchId: 'b4', name: 'Siddharth Iyer', email: 'siddharth.iyer@email.com', phone: '9876543259', age: 21, gender: 'Male', roomId: '801', bedId: '801-A', joinDate: '2023-09-18', guardianName: 'Chandrasekhar Iyer', guardianPhone: '9876543249', address: '741 Nampally, Hyderabad' },
  { id: 'r51', branchId: 'b4', name: 'Ritika Malhotra', email: 'ritika.malhotra@email.com', phone: '9876543260', age: 19, gender: 'Female', roomId: '801', bedId: '801-B', joinDate: '2023-08-28', guardianName: 'Rajesh Malhotra', guardianPhone: '9876543250', address: '852 Begumpet, Hyderabad' },
  { id: 'r52', branchId: 'b4', name: 'Varun Joshi', email: 'varun.joshi@email.com', phone: '9876543261', age: 22, gender: 'Male', roomId: '802', bedId: '802-A', joinDate: '2023-10-04', guardianName: 'Prakash Joshi', guardianPhone: '9876543251', address: '963 Somajiguda, Hyderabad' },
  { id: 'r53', branchId: 'b4', name: 'Aadhya Saxena', email: 'aadhya.saxena@email.com', phone: '9876543262', age: 20, gender: 'Female', roomId: '802', bedId: '802-B', joinDate: '2023-09-26', guardianName: 'Vikram Saxena', guardianPhone: '9876543252', address: '147 Begum Bazaar, Hyderabad' },
];

const INITIAL_PAYMENTS: Payment[] = [
  // Branch B1 - Delhi (13 residents, 2-3 payments each = ~35 records)
  { id: 'p1', branchId: 'b1', residentId: 'r1', residentName: 'Riya Sharma', amount: 15000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-05', mode: 'Online', transactionId: 'TXN001' },
  { id: 'p2', branchId: 'b1', residentId: 'r1', residentName: 'Riya Sharma', amount: 15000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-03', mode: 'Cash', remarks: 'On time' },
  { id: 'p3', branchId: 'b1', residentId: 'r2', residentName: 'Arjun Gowda', amount: 10000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-08', mode: 'Online', transactionId: 'TXN002' },
  { id: 'p4', branchId: 'b1', residentId: 'r2', residentName: 'Arjun Gowda', amount: 10000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-05', mode: 'Cash' },
  { id: 'p5', branchId: 'b1', residentId: 'r3', residentName: 'Nisha Reddy', amount: 10000, month: '2023-10', status: PaymentStatus.DUE },
  { id: 'p6', branchId: 'b1', residentId: 'r3', residentName: 'Nisha Reddy', amount: 10000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-08', mode: 'UPI', transactionId: 'UPI001' },
  { id: 'p7', branchId: 'b1', residentId: 'r4', residentName: 'Karthik Menon', amount: 15000, month: '2023-10', status: PaymentStatus.OVERDUE, remarks: 'Pending since October' },
  { id: 'p8', branchId: 'b1', residentId: 'r4', residentName: 'Karthik Menon', amount: 15000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p9', branchId: 'b1', residentId: 'r5', residentName: 'Sneha Desai', amount: 10000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-06', mode: 'Online', transactionId: 'TXN003' },
  { id: 'p10', branchId: 'b1', residentId: 'r5', residentName: 'Sneha Desai', amount: 10000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-04', mode: 'Cash' },
  { id: 'p11', branchId: 'b1', residentId: 'r6', residentName: 'Aditya Kumar', amount: 15000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-10', mode: 'UPI', transactionId: 'UPI002' },
  { id: 'p12', branchId: 'b1', residentId: 'r6', residentName: 'Aditya Kumar', amount: 15000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p13', branchId: 'b1', residentId: 'r7', residentName: 'Divya Nair', amount: 15000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-07', mode: 'Online', transactionId: 'TXN004' },
  { id: 'p14', branchId: 'b1', residentId: 'r7', residentName: 'Divya Nair', amount: 15000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-02', mode: 'Cash' },
  { id: 'p15', branchId: 'b1', residentId: 'r8', residentName: 'Rajesh Rao', amount: 10000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-09', mode: 'Online', transactionId: 'TXN005' },
  { id: 'p16', branchId: 'b1', residentId: 'r8', residentName: 'Rajesh Rao', amount: 10000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p17', branchId: 'b1', residentId: 'r9', residentName: 'Priya Singh', amount: 15000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-11', mode: 'Cash' },
  { id: 'p18', branchId: 'b1', residentId: 'r9', residentName: 'Priya Singh', amount: 15000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-06', mode: 'UPI', transactionId: 'UPI003' },
  { id: 'p19', branchId: 'b1', residentId: 'r10', residentName: 'Vikram Patel', amount: 10000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-12', mode: 'Online', transactionId: 'TXN006' },
  { id: 'p20', branchId: 'b1', residentId: 'r10', residentName: 'Vikram Patel', amount: 10000, month: '2023-11', status: PaymentStatus.OVERDUE },
  { id: 'p21', branchId: 'b1', residentId: 'r11', residentName: 'Anjali Verma', amount: 10000, month: '2023-10', status: PaymentStatus.DUE },
  { id: 'p22', branchId: 'b1', residentId: 'r11', residentName: 'Anjali Verma', amount: 10000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-07', mode: 'Cash' },
  { id: 'p23', branchId: 'b1', residentId: 'r12', residentName: 'Rohan Dutt', amount: 10000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-14', mode: 'UPI', transactionId: 'UPI004' },
  { id: 'p24', branchId: 'b1', residentId: 'r12', residentName: 'Rohan Dutt', amount: 10000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-09', mode: 'Online', transactionId: 'TXN007' },
  { id: 'p25', branchId: 'b1', residentId: 'r13', residentName: 'Meera Chopra', amount: 10000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-13', mode: 'Cash' },
  { id: 'p26', branchId: 'b1', residentId: 'r13', residentName: 'Meera Chopra', amount: 10000, month: '2023-11', status: PaymentStatus.DUE },

  // Branch B2 - Mumbai (15 residents, 2 payments each = ~30 records)
  { id: 'p27', branchId: 'b2', residentId: 'r14', residentName: 'Priya Gupta', amount: 14000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-15', mode: 'Online', transactionId: 'TXN008' },
  { id: 'p28', branchId: 'b2', residentId: 'r14', residentName: 'Priya Gupta', amount: 14000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-10', mode: 'Cash' },
  { id: 'p29', branchId: 'b2', residentId: 'r15', residentName: 'Ashok Sharma', amount: 9000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-16', mode: 'UPI', transactionId: 'UPI005' },
  { id: 'p30', branchId: 'b2', residentId: 'r15', residentName: 'Ashok Sharma', amount: 9000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p31', branchId: 'b2', residentId: 'r16', residentName: 'Kavya Malhotra', amount: 14000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-17', mode: 'Online', transactionId: 'TXN009' },
  { id: 'p32', branchId: 'b2', residentId: 'r16', residentName: 'Kavya Malhotra', amount: 14000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-11', mode: 'Cash' },
  { id: 'p33', branchId: 'b2', residentId: 'r17', residentName: 'Nikhil Joshi', amount: 9000, month: '2023-10', status: PaymentStatus.OVERDUE, remarks: 'Payment pending' },
  { id: 'p34', branchId: 'b2', residentId: 'r17', residentName: 'Nikhil Joshi', amount: 9000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p35', branchId: 'b2', residentId: 'r18', residentName: 'Sneha Bhatt', amount: 9000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-18', mode: 'Cash' },
  { id: 'p36', branchId: 'b2', residentId: 'r18', residentName: 'Sneha Bhatt', amount: 9000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-12', mode: 'UPI', transactionId: 'UPI006' },
  { id: 'p37', branchId: 'b2', residentId: 'r19', residentName: 'Arjun Desai', amount: 9000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-19', mode: 'Online', transactionId: 'TXN010' },
  { id: 'p38', branchId: 'b2', residentId: 'r19', residentName: 'Arjun Desai', amount: 9000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-13', mode: 'Cash' },
  { id: 'p39', branchId: 'b2', residentId: 'r20', residentName: 'Sakshi Tiwari', amount: 9000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-20', mode: 'Cash' },
  { id: 'p40', branchId: 'b2', residentId: 'r20', residentName: 'Sakshi Tiwari', amount: 9000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p41', branchId: 'b2', residentId: 'r21', residentName: 'Varun Chawla', amount: 9000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-21', mode: 'UPI', transactionId: 'UPI007' },
  { id: 'p42', branchId: 'b2', residentId: 'r21', residentName: 'Varun Chawla', amount: 9000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-14', mode: 'Online', transactionId: 'TXN011' },
  { id: 'p43', branchId: 'b2', residentId: 'r22', residentName: 'Neha Rao', amount: 14000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-22', mode: 'Cash' },
  { id: 'p44', branchId: 'b2', residentId: 'r22', residentName: 'Neha Rao', amount: 14000, month: '2023-11', status: PaymentStatus.OVERDUE },
  { id: 'p45', branchId: 'b2', residentId: 'r23', residentName: 'Rohan Menon', amount: 14000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-23', mode: 'Online', transactionId: 'TXN012' },
  { id: 'p46', branchId: 'b2', residentId: 'r23', residentName: 'Rohan Menon', amount: 14000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-15', mode: 'Cash' },
  { id: 'p47', branchId: 'b2', residentId: 'r24', residentName: 'Diya Shenoy', amount: 14000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-24', mode: 'UPI', transactionId: 'UPI008' },
  { id: 'p48', branchId: 'b2', residentId: 'r24', residentName: 'Diya Shenoy', amount: 14000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p49', branchId: 'b2', residentId: 'r25', residentName: 'Karan Verma', amount: 9000, month: '2023-10', status: PaymentStatus.DUE },
  { id: 'p50', branchId: 'b2', residentId: 'r25', residentName: 'Karan Verma', amount: 9000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-16', mode: 'Cash' },
  { id: 'p51', branchId: 'b2', residentId: 'r26', residentName: 'Pooja Kadam', amount: 9000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-25', mode: 'Online', transactionId: 'TXN013' },
  { id: 'p52', branchId: 'b2', residentId: 'r26', residentName: 'Pooja Kadam', amount: 9000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-17', mode: 'UPI', transactionId: 'UPI009' },
  { id: 'p53', branchId: 'b2', residentId: 'r27', residentName: 'Aman Kulkarni', amount: 9000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-26', mode: 'Cash' },
  { id: 'p54', branchId: 'b2', residentId: 'r27', residentName: 'Aman Kulkarni', amount: 9000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-18', mode: 'Online', transactionId: 'TXN014' },
  { id: 'p55', branchId: 'b2', residentId: 'r28', residentName: 'Radhika Iyer', amount: 14000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-27', mode: 'Cash' },
  { id: 'p56', branchId: 'b2', residentId: 'r28', residentName: 'Radhika Iyer', amount: 14000, month: '2023-11', status: PaymentStatus.DUE },

  // Branch B3 - Bangalore (12 residents, 2 payments each = ~24 records)
  { id: 'p57', branchId: 'b3', residentId: 'r29', residentName: 'Ananya Singh', amount: 16000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-28', mode: 'UPI', transactionId: 'UPI010' },
  { id: 'p58', branchId: 'b3', residentId: 'r29', residentName: 'Ananya Singh', amount: 16000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-19', mode: 'Online', transactionId: 'TXN015' },
  { id: 'p59', branchId: 'b3', residentId: 'r30', residentName: 'Arun Kumar', amount: 16000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-29', mode: 'Cash' },
  { id: 'p60', branchId: 'b3', residentId: 'r30', residentName: 'Arun Kumar', amount: 16000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p61', branchId: 'b3', residentId: 'r31', residentName: 'Hema Desai', amount: 16000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-30', mode: 'UPI', transactionId: 'UPI011' },
  { id: 'p62', branchId: 'b3', residentId: 'r31', residentName: 'Hema Desai', amount: 16000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-20', mode: 'Cash' },
  { id: 'p63', branchId: 'b3', residentId: 'r32', residentName: 'Sanjay Nair', amount: 11000, month: '2023-10', status: PaymentStatus.OVERDUE, remarks: 'Pending for review' },
  { id: 'p64', branchId: 'b3', residentId: 'r32', residentName: 'Sanjay Nair', amount: 11000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p65', branchId: 'b3', residentId: 'r33', residentName: 'Riya Reddy', amount: 11000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-10-31', mode: 'Online', transactionId: 'TXN016' },
  { id: 'p66', branchId: 'b3', residentId: 'r33', residentName: 'Riya Reddy', amount: 11000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-21', mode: 'Cash' },
  { id: 'p67', branchId: 'b3', residentId: 'r34', residentName: 'Vikram Rao', amount: 11000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-01', mode: 'Cash' },
  { id: 'p68', branchId: 'b3', residentId: 'r34', residentName: 'Vikram Rao', amount: 11000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-22', mode: 'UPI', transactionId: 'UPI012' },
  { id: 'p69', branchId: 'b3', residentId: 'r35', residentName: 'Shreya Sharma', amount: 11000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-02', mode: 'Online', transactionId: 'TXN017' },
  { id: 'p70', branchId: 'b3', residentId: 'r35', residentName: 'Shreya Sharma', amount: 11000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p71', branchId: 'b3', residentId: 'r36', residentName: 'Nitin Patel', amount: 11000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-03', mode: 'Cash' },
  { id: 'p72', branchId: 'b3', residentId: 'r36', residentName: 'Nitin Patel', amount: 11000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-23', mode: 'UPI', transactionId: 'UPI013' },
  { id: 'p73', branchId: 'b3', residentId: 'r37', residentName: 'Pooja Sharma', amount: 16000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-04', mode: 'Online', transactionId: 'TXN018' },
  { id: 'p74', branchId: 'b3', residentId: 'r37', residentName: 'Pooja Sharma', amount: 16000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-24', mode: 'Cash' },
  { id: 'p75', branchId: 'b3', residentId: 'r38', residentName: 'Arjun Singh', amount: 16000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-05', mode: 'UPI', transactionId: 'UPI014' },
  { id: 'p76', branchId: 'b3', residentId: 'r38', residentName: 'Arjun Singh', amount: 16000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p77', branchId: 'b3', residentId: 'r39', residentName: 'Divya Singh', amount: 16000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-06', mode: 'Cash' },
  { id: 'p78', branchId: 'b3', residentId: 'r39', residentName: 'Divya Singh', amount: 16000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-25', mode: 'Online', transactionId: 'TXN019' },
  { id: 'p79', branchId: 'b3', residentId: 'r40', residentName: 'Rakesh Verma', amount: 11000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-07', mode: 'Cash' },
  { id: 'p80', branchId: 'b3', residentId: 'r40', residentName: 'Rakesh Verma', amount: 11000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-26', mode: 'UPI', transactionId: 'UPI015' },

  // Branch B4 - Hyderabad (13 residents, 2 payments each = ~26 records)
  { id: 'p81', branchId: 'b4', residentId: 'r41', residentName: 'Sana Khan', amount: 13000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-08', mode: 'Online', transactionId: 'TXN020' },
  { id: 'p82', branchId: 'b4', residentId: 'r41', residentName: 'Sana Khan', amount: 13000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-27', mode: 'Cash' },
  { id: 'p83', branchId: 'b4', residentId: 'r42', residentName: 'Akshay Pandey', amount: 13000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-09', mode: 'UPI', transactionId: 'UPI016' },
  { id: 'p84', branchId: 'b4', residentId: 'r42', residentName: 'Akshay Pandey', amount: 13000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p85', branchId: 'b4', residentId: 'r43', residentName: 'Shruti Prabhu', amount: 13000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-10', mode: 'Cash' },
  { id: 'p86', branchId: 'b4', residentId: 'r43', residentName: 'Shruti Prabhu', amount: 13000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-28', mode: 'Online', transactionId: 'TXN021' },
  { id: 'p87', branchId: 'b4', residentId: 'r44', residentName: 'Rohan Sharma', amount: 8500, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-11', mode: 'Cash' },
  { id: 'p88', branchId: 'b4', residentId: 'r44', residentName: 'Rohan Sharma', amount: 8500, month: '2023-11', status: PaymentStatus.OVERDUE },
  { id: 'p89', branchId: 'b4', residentId: 'r45', residentName: 'Isha Chopra', amount: 8500, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-12', mode: 'UPI', transactionId: 'UPI017' },
  { id: 'p90', branchId: 'b4', residentId: 'r45', residentName: 'Isha Chopra', amount: 8500, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-29', mode: 'Cash' },
  { id: 'p91', branchId: 'b4', residentId: 'r46', residentName: 'Aditya Reddy', amount: 8500, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-13', mode: 'Online', transactionId: 'TXN022' },
  { id: 'p92', branchId: 'b4', residentId: 'r46', residentName: 'Aditya Reddy', amount: 8500, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p93', branchId: 'b4', residentId: 'r47', residentName: 'Neha Gupta', amount: 8500, month: '2023-10', status: PaymentStatus.DUE },
  { id: 'p94', branchId: 'b4', residentId: 'r47', residentName: 'Neha Gupta', amount: 8500, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-11-30', mode: 'Cash' },
  { id: 'p95', branchId: 'b4', residentId: 'r48', residentName: 'Harsh Verma', amount: 8500, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-14', mode: 'UPI', transactionId: 'UPI018' },
  { id: 'p96', branchId: 'b4', residentId: 'r48', residentName: 'Harsh Verma', amount: 8500, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-10-01', mode: 'Online', transactionId: 'TXN023' },
  { id: 'p97', branchId: 'b4', residentId: 'r49', residentName: 'Priya Nair', amount: 13000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-15', mode: 'Cash' },
  { id: 'p98', branchId: 'b4', residentId: 'r49', residentName: 'Priya Nair', amount: 13000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-10-02', mode: 'UPI', transactionId: 'UPI019' },
  { id: 'p99', branchId: 'b4', residentId: 'r50', residentName: 'Siddharth Iyer', amount: 13000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-16', mode: 'Online', transactionId: 'TXN024' },
  { id: 'p100', branchId: 'b4', residentId: 'r50', residentName: 'Siddharth Iyer', amount: 13000, month: '2023-11', status: PaymentStatus.DUE },
  { id: 'p101', branchId: 'b4', residentId: 'r51', residentName: 'Ritika Malhotra', amount: 13000, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-17', mode: 'Cash' },
  { id: 'p102', branchId: 'b4', residentId: 'r51', residentName: 'Ritika Malhotra', amount: 13000, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-10-03', mode: 'UPI', transactionId: 'UPI020' },
  { id: 'p103', branchId: 'b4', residentId: 'r52', residentName: 'Varun Joshi', amount: 8500, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-18', mode: 'Cash' },
  { id: 'p104', branchId: 'b4', residentId: 'r52', residentName: 'Varun Joshi', amount: 8500, month: '2023-11', status: PaymentStatus.OVERDUE },
  { id: 'p105', branchId: 'b4', residentId: 'r53', residentName: 'Aadhya Saxena', amount: 8500, month: '2023-10', status: PaymentStatus.PAID, paymentDate: '2023-11-19', mode: 'Online', transactionId: 'TXN025' },
  { id: 'p106', branchId: 'b4', residentId: 'r53', residentName: 'Aadhya Saxena', amount: 8500, month: '2023-11', status: PaymentStatus.PAID, paymentDate: '2023-10-04', mode: 'Cash' },
];

const INITIAL_COMPLAINTS: Complaint[] = [
  { id: 'c1', branchId: 'b1', residentId: 'r1', residentName: 'Riya Sharma', title: 'Leaking Tap', description: 'Bathroom tap is leaking.', category: 'Water', priority: 'Medium', status: ComplaintStatus.OPEN, createdAt: new Date().toISOString() },
  { id: 'c2', branchId: 'b1', residentId: 'r2', residentName: 'Arjun Gowda', title: 'Fan Broken', description: 'Ceiling fan making noise.', category: 'Electricity', priority: 'High', status: ComplaintStatus.IN_PROGRESS, createdAt: new Date().toISOString(), assignedStaffId: 's1', assignedStaffName: 'Narayan Reddy' },
];

const INITIAL_VISITORS: Visitor[] = [
  { id: 'v1', branchId: 'b1', visitorName: 'Rajesh Prasad', phone: '9876543220', residentId: 'r1', residentName: 'Riya Sharma', timeIn: new Date().toISOString(), purpose: 'Study' },
];

const INITIAL_NOTICES: Notice[] = [
  { id: 'n1', branchId: 'b1', title: 'Gate Closing Time', content: 'Main gate closes at 10 PM strictly. Night passes available from security office.', date: '2023-10-01', type: 'General' },
  { id: 'n2', branchId: 'b2', title: 'Water Tank Cleaning', content: 'No water supply on Sunday 10am-2pm. Store water beforehand.', date: '2023-10-15', type: 'Maintenance' },
];

const INITIAL_LEAVES: LeaveRequest[] = [
  { id: 'l1', branchId: 'b1', residentId: 'r1', residentName: 'Riya Sharma', startDate: '2023-11-01', endDate: '2023-11-05', reason: 'Going home for Diwali', status: LeaveStatus.PENDING },
];

// Helper
const getStorage = <T>(key: string, initial: T): T => {
  const saved = localStorage.getItem(key);
  const data = saved ? JSON.parse(saved) : initial;
  
  // Version check: If residents data is stale (less than 53 entries), reset to initial
  if (key === 'residents' && Array.isArray(data) && data.length < 50) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial as T;
  }
  
  // Version check: If rooms data is stale (less than 40 entries), reset to initial
  if (key === 'rooms' && Array.isArray(data) && data.length < 35) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial as T;
  }
  
  // Version check: If payments data is stale (less than 100 entries), reset to initial
  if (key === 'payments' && Array.isArray(data) && data.length < 100) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial as T;
  }
  
  return data;
};

const setStorage = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const MockDB = {
  getBranches: (): Branch[] => getStorage('branches', INITIAL_BRANCHES),
  
  getRooms: (branchId?: string): Room[] => {
    const all = getStorage('rooms', INITIAL_ROOMS);
    return branchId ? all.filter(r => r.branchId === branchId) : all;
  },
  saveRooms: (rooms: Room[]) => setStorage('rooms', rooms),

  getResidents: (branchId?: string): Resident[] => {
    const all = getStorage('residents', INITIAL_RESIDENTS);
    return branchId ? all.filter(r => r.branchId === branchId) : all;
  },
  saveResidents: (residents: Resident[]) => setStorage('residents', residents),

  getStaff: (branchId?: string): Staff[] => {
    const all = getStorage('staff', INITIAL_STAFF);
    return branchId ? all.filter(s => s.branchId === branchId) : all;
  },
  saveStaff: (staff: Staff[]) => setStorage('staff', staff),

  getPayments: (branchId?: string): Payment[] => {
    const all = getStorage('payments', INITIAL_PAYMENTS);
    return branchId ? all.filter(p => p.branchId === branchId) : all;
  },
  savePayments: (payments: Payment[]) => setStorage('payments', payments),

  getComplaints: (branchId?: string): Complaint[] => {
    const all = getStorage('complaints', INITIAL_COMPLAINTS);
    return branchId ? all.filter(c => c.branchId === branchId) : all;
  },
  saveComplaints: (complaints: Complaint[]) => setStorage('complaints', complaints),

  getVisitors: (branchId?: string): Visitor[] => {
    const all = getStorage('visitors', INITIAL_VISITORS);
    return branchId ? all.filter(v => v.branchId === branchId) : all;
  },
  saveVisitors: (visitors: Visitor[]) => setStorage('visitors', visitors),

  getNotices: (branchId?: string): Notice[] => {
    const all = getStorage('notices', INITIAL_NOTICES);
    return branchId ? all.filter(n => n.branchId === branchId) : all;
  },
  saveNotices: (notices: Notice[]) => setStorage('notices', notices),

  getLeaves: (branchId?: string): LeaveRequest[] => {
    const all = getStorage('leaves', INITIAL_LEAVES);
    return branchId ? all.filter(l => l.branchId === branchId) : all;
  },
  saveLeaves: (leaves: LeaveRequest[]) => setStorage('leaves', leaves),

  // Stats
  getStats: (branchId: string, role?: Role, userId?: string): DashboardStats => {
    const rooms = MockDB.getRooms(branchId);
    const residents = MockDB.getResidents(branchId);
    const complaints = MockDB.getComplaints(branchId);
    const payments = MockDB.getPayments(branchId);
    const visitors = MockDB.getVisitors(branchId);

    // Calculate beds
    const totalBeds = rooms.reduce((acc, r) => acc + r.beds.length, 0);
    const occupiedBeds = rooms.reduce((acc, r) => acc + r.beds.filter(b => b.isOccupied).length, 0);

    const baseStats = {
      totalRooms: rooms.length,
      availableBeds: totalBeds - occupiedBeds,
      totalResidents: residents.length,
      pendingComplaints: complaints.filter(c => c.status !== ComplaintStatus.RESOLVED).length,
      pendingPaymentsAmount: payments.filter(p => p.status !== PaymentStatus.PAID).reduce((acc, p) => acc + p.amount, 0),
      todaysVisitors: visitors.filter(v => new Date(v.timeIn).toDateString() === new Date().toDateString()).length,
    };

    if (role === Role.RESIDENT && userId) {
        return {
            ...baseStats,
            myDueAmount: payments.filter(p => p.residentId === userId && p.status !== PaymentStatus.PAID).reduce((acc, p) => acc + p.amount, 0),
            myOpenComplaints: complaints.filter(c => c.residentId === userId && c.status !== ComplaintStatus.RESOLVED).length,
        }
    }

    if (role === Role.STAFF && userId) {
        return {
            ...baseStats,
            myPendingTasks: complaints.filter(c => c.assignedStaffId === userId && c.status !== ComplaintStatus.RESOLVED).length,
        }
    }

    return baseStats;
  },

  // Operations
  allocateBed: (residentId: string, roomId: string, bedId: string) => {
    const rooms = MockDB.getRooms(); // Get all to save all
    const residents = MockDB.getResidents();
    
    // 1. Find resident
    const residentIndex = residents.findIndex(r => r.id === residentId);
    if (residentIndex === -1) throw new Error("Resident not found");
    const resident = residents[residentIndex];

    // 2. Unallocate current bed if any
    if (resident.roomId && resident.bedId) {
       const oldRoomIndex = rooms.findIndex(r => r.id === resident.roomId);
       if (oldRoomIndex !== -1) {
         const bedIndex = rooms[oldRoomIndex].beds.findIndex(b => b.id === resident.bedId);
         if (bedIndex !== -1) {
            rooms[oldRoomIndex].beds[bedIndex].isOccupied = false;
            rooms[oldRoomIndex].beds[bedIndex].residentId = undefined;
         }
       }
    }

    // 3. Allocate new bed
    const roomIndex = rooms.findIndex(r => r.id === roomId);
    if (roomIndex === -1) throw new Error("Room not found");
    
    const bedIndex = rooms[roomIndex].beds.findIndex(b => b.id === bedId);
    if (bedIndex === -1) throw new Error("Bed not found");
    if (rooms[roomIndex].beds[bedIndex].isOccupied) throw new Error("Bed already occupied");

    rooms[roomIndex].beds[bedIndex].isOccupied = true;
    rooms[roomIndex].beds[bedIndex].residentId = residentId;

    resident.roomId = roomId;
    resident.bedId = bedId;
    resident.branchId = rooms[roomIndex].branchId; // Ensure resident belongs to branch

    MockDB.saveRooms(rooms);
    MockDB.saveResidents(residents);
  }
};