import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { useNavigate } from 'react-router-dom';
import { BedDouble, ShieldCheck, Wrench } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>(Role.ADMIN);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email, role);
      navigate('/');
    }
  };

  const roleConfig = {
    [Role.ADMIN]: { label: 'Admin', color: 'text-indigo-600' },
    [Role.RESIDENT]: { label: 'Resident', color: 'text-green-600' },
    [Role.SECURITY]: { label: 'Security', color: 'text-blue-600' },
    [Role.STAFF]: { label: 'Staff', color: 'text-orange-600' },
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
           <div className="p-3 bg-indigo-600 rounded-lg text-white mb-2">
             <BedDouble size={32} />
           </div>
           <h1 className="text-2xl font-bold text-gray-800">Vasa•Mitra</h1>
           <p className="text-gray-500">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
           {/* Role Toggle Grid */}
           <div className="grid grid-cols-2 gap-2 bg-gray-50 p-2 rounded-lg mb-6">
              {Object.values(Role).map((r) => (
                 <button
                   key={r}
                   type="button"
                   className={`py-2 rounded-md text-sm font-medium transition capitalize ${role === r ? 'bg-white shadow text-indigo-600 ring-1 ring-black/5' : 'text-gray-500 hover:text-gray-700'}`}
                   onClick={() => setRole(r)}
                 >
                   {r}
                 </button>
              ))}
           </div>

           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
             <input
               type="email"
               required
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               placeholder={`${role}@example.com`}
               className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
             />
           </div>

           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
             <input
               type="password"
               required
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               placeholder="••••••••"
               className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
             />
           </div>

           <button
             type="submit"
             className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
           >
             Sign In as {roleConfig[role].label}
           </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-400">
           <p>For Demo Use Only</p>
           <p>Email: any / Password: any</p>
        </div>
      </div>
    </div>
  );
};

export default Login;