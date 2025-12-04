import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role, Branch } from '../types';
import { MockDB } from '../services/mockDatabase';

interface AuthContextType {
  user: User | null;
  currentBranch: Branch | null;
  availableBranches: Branch[];
  setBranch: (branchId: string) => void;
  login: (email: string, role: Role) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [currentBranch, setCurrentBranch] = useState<Branch | null>(null);
  const [availableBranches, setAvailableBranches] = useState<Branch[]>([]);

  useEffect(() => {
    // Load branches
    const branches = MockDB.getBranches();
    setAvailableBranches(branches);

    // Check localStorage for persisted session
    const storedUser = localStorage.getItem('hostel_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      
      // Restore branch preference or default
      if (parsedUser.role === Role.ADMIN) {
         const storedBranchId = localStorage.getItem('current_branch_id');
         const branch = branches.find(b => b.id === storedBranchId) || branches[0];
         setCurrentBranch(branch);
      } else {
         // Residents/Staff are locked to their branch
         const branch = branches.find(b => b.id === parsedUser.branchId) || branches[0];
         setCurrentBranch(branch);
      }
    } else {
       // No user, but set default branch for context
       setCurrentBranch(branches[0]);
    }
  }, []);

  const setBranch = (branchId: string) => {
    const branch = availableBranches.find(b => b.id === branchId);
    if (branch) {
      setCurrentBranch(branch);
      localStorage.setItem('current_branch_id', branchId);
    }
  };

  const login = (email: string, role: Role) => {
    const branches = MockDB.getBranches();
    // Default branch for user creation
    const defaultBranchId = branches[0].id; 

    let mockUser: User = {
      id: 'admin-1',
      name: 'Admin User',
      email,
      role,
      branchId: defaultBranchId
    };

    if (role === Role.RESIDENT) {
        mockUser = {
            id: 'res-user-1',
            name: 'Alice Johnson',
            email,
            role,
            residentId: 'r1',
            branchId: defaultBranchId
        };
    } else if (role === Role.SECURITY) {
        mockUser = {
            id: 'sec-user-1',
            name: 'Gatekeeper Bob',
            email,
            role,
            branchId: defaultBranchId
        };
    } else if (role === Role.STAFF) {
        mockUser = {
            id: 'staff-user-1',
            name: 'Ramesh Kumar',
            email,
            role,
            staffId: 's1', // Corresponds to Ramesh in mock DB
            branchId: defaultBranchId
        };
    }
    
    setUser(mockUser);
    localStorage.setItem('hostel_user', JSON.stringify(mockUser));

    // If Admin, load last used branch or default. If User, load their assigned branch.
    if (role === Role.ADMIN) {
        setBranch(branches[0].id);
    } else {
        const userBranch = branches.find(b => b.id === mockUser.branchId);
        if (userBranch) setCurrentBranch(userBranch);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hostel_user');
    localStorage.removeItem('current_branch_id');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, currentBranch, availableBranches, setBranch }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};