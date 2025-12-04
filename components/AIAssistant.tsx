import React, { useState } from 'react';
// Note: the official `@google/genai` Node client is not browser-safe.
// We use a local mock response generator in the client to avoid bundling
// a Node-only SDK and to avoid exposing API keys in the browser.
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { MockDB } from '../services/mockDatabase';
import { useAuth } from '../context/AuthContext';

const AIAssistant = () => {
  const { currentBranch } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: 'Hi! I am your Hostel Assistant. Ask me about room availability, pending payments, or to draft a notice.' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    if (!currentBranch) {
        setMessages(prev => [...prev, { role: 'user', text: input }, { role: 'model', text: "Please select a branch first to get relevant information." }]);
        setInput('');
        return;
    }

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      // Prepare context data for the model
      const stats = MockDB.getStats(currentBranch.id);
      const rooms = MockDB.getRooms(currentBranch.id);
      const complaints = MockDB.getComplaints(currentBranch.id);
      const payments = MockDB.getPayments(currentBranch.id);
      const residentsWithDue = new Set(payments.filter(p => p.status !== 'Paid').map(p => p.residentId)).size;
      
      const contextData = `
        Current Hostel Status for branch ${currentBranch.name}:
        - Total Rooms: ${stats.totalRooms}
        - Available Beds: ${stats.availableBeds}
        - Total Residents: ${stats.totalResidents}
        - Pending Complaints: ${stats.pendingComplaints}
        - Pending Payments Amount: $${stats.pendingPaymentsAmount}
        
        Recent Complaints: ${complaints.slice(0, 3).map(c => c.title + ' (' + c.status + ')').join(', ')}
        Room occupancy details: ${rooms.map(r => {
            const occupied = r.beds.filter(b => b.isOccupied).length;
            const capacity = r.beds.length;
            return `Room ${r.roomNumber}: ${occupied}/${capacity}`;
        }).join(', ')}
      `;

      // If a real AI backend is configured, you should call it from a
      // server-side endpoint to keep the API key secret. For local/dev
      // convenience we provide a deterministic mock response here.
      const hasApiKey = Boolean((import.meta as any).env?.VITE_GOOGLE_API_KEY);

      if (hasApiKey) {
        // NOTE: We do not call the Node client from the browser here. If
        // you have a server endpoint (recommended) you can call it like:
        // const res = await fetch('/api/genai', { method: 'POST', body: JSON.stringify({ prompt }) })
        // and use the returned text. For now, fall back to the mock below.
      }

      // Local mock response generator (safe for the browser)
      const generateMockResponse = (question: string) => {
        const q = question.toLowerCase();
        if (q.includes('available') || q.includes('vacant') || q.includes('availability')) {
          return `Branch ${currentBranch.name} has ${stats.availableBeds} available beds across ${stats.totalRooms} rooms.`;
        }
        if (q.includes('pending') && q.includes('payment')) {
          return `There are ${residentsWithDue} residents with pending payments amounting to ₹${Math.round(stats.pendingPaymentsAmount || 0)}.`;
        }
        if (q.includes('complaint') || q.includes('issues')) {
          return `There are ${stats.pendingComplaints} pending complaints. Recent: ${complaints.slice(0,3).map(c=>c.title).join(', ')}`;
        }
        if (q.includes('draft') && (q.includes('notice') || q.includes('email'))) {
          return `Subject: Notice from ${currentBranch.name}\n\nDear Residents,\n\nPlease note the following update: [insert details].\n\nRegards,\n${currentBranch.name} Management`;
        }
        // Generic fallback
        return `I can help with room availability, payments, complaints, or drafting notices. For branch ${currentBranch.name}, there are ${stats.availableBeds} available beds.`;
      };

      const mockText = generateMockResponse(userMsg);
      setMessages(prev => [...prev, { role: 'model', text: mockText }]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting to the AI service right now. Please check your API key." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all z-50 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Sparkles size={24} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={18} />
              <h3 className="font-semibold">Hostel AI Assistant</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
               <div className="flex justify-start">
                <div className="bg-gray-200 p-2 rounded-lg text-xs animate-pulse">Thinking...</div>
               </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-indigo-500"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;