'use client';

import React, { useState, useEffect } from 'react';
// Import from the firebase file located in the app directory
import { db, auth } from '../../lib/firebase'; 
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { 
  collection, query, orderBy, onSnapshot, 
  addDoc, deleteDoc, doc, serverTimestamp 
} from 'firebase/firestore';
import { 
  Lock, LayoutDashboard, DollarSign, Users, 
  Megaphone, Plus, Trash2, X, MapPin, LogOut, Calendar, Briefcase 
} from 'lucide-react';

export default function AdminPage() {
  // --- STATE ---
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  // Dashboard UI State
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'campaigns' | 'volunteers'
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Data State
  const [donations, setDonations] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [volunteers, setVolunteers] = useState([]);

  // Form State for New Campaign
  const [newCampaign, setNewCampaign] = useState({
    title: '', location: '', goal: '', image: '', category: 'General', desc: ''
  });

  // Use the app ID provided by the environment or default
  const appId = typeof __app_id !== 'undefined' ? __app_id : 'nayi-kiran-default';

  // --- 1. AUTHENTICATION ---
  useEffect(() => {
    if (!auth) { setLoading(false); return; }
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.error(err);
      setAuthError('Invalid credentials. Please check Firebase Console.');
    }
  };

  // --- 2. DATA FETCHING (Real-time) ---
  useEffect(() => {
    if (!user || !db) return;

    // Fetch Donations (Live)
    const unsubDonations = onSnapshot(
      query(collection(db, 'artifacts', appId, 'public', 'data', 'donations'), orderBy('date', 'desc')), 
      (snap) => setDonations(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );

    // Fetch Campaigns (Live)
    const unsubCampaigns = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'campaigns'), 
      (snap) => setCampaigns(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );

    // Fetch Volunteers (Live)
    const unsubVolunteers = onSnapshot(
      query(collection(db, 'artifacts', appId, 'public', 'data', 'volunteers'), orderBy('date', 'desc')), 
      (snap) => setVolunteers(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    );

    return () => { unsubDonations(); unsubCampaigns(); unsubVolunteers(); };
  }, [user]);

  // --- 3. ACTIONS ---

  const handleAddCampaign = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'campaigns'), {
        ...newCampaign,
        goal: Number(newCampaign.goal),
        raised: 0,
        createdAt: serverTimestamp()
      });
      setIsModalOpen(false);
      setNewCampaign({ title: '', location: '', goal: '', image: '', category: 'General', desc: '' });
      alert("Campaign Launched Successfully!");
    } catch (error) {
      console.error("Error adding campaign", error);
      alert("Failed to add campaign.");
    }
  };

  const handleDeleteCampaign = async (id) => {
    if(confirm("Are you sure you want to delete this campaign? This cannot be undone.")) {
      await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'campaigns', id));
    }
  };

  // --- 4. RENDER UI ---

  if (loading) return <div className="h-screen flex items-center justify-center text-stone-400 animate-pulse font-medium">Loading Portal...</div>;

  // LOGIN VIEW
  if (!user) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-stone-100 px-4">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-sm border border-stone-100">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg">
              <Lock className="h-6 w-6"/>
            </div>
            <h2 className="font-serif font-bold text-2xl text-emerald-950">Staff Portal</h2>
            <p className="text-stone-500 text-xs mt-1">Authorized Personnel Only</p>
          </div>
          
          <div className="space-y-4">
            <input 
                type="email" 
                placeholder="Email (e.g. admin@nayikiran.org)" 
                value={email} 
                onChange={e=>setEmail(e.target.value)} 
                className="w-full border border-stone-200 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all" 
            />
            <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={e=>setPassword(e.target.value)} 
                className="w-full border border-stone-200 rounded-xl p-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all" 
            />
          </div>
          
          {authError && <p className="text-red-500 text-xs text-center mt-4 font-medium">{authError}</p>}
          
          <button className="w-full bg-emerald-900 text-white py-3 rounded-xl font-bold hover:bg-emerald-800 mt-6 shadow-lg shadow-emerald-900/20 transition-all">
            Secure Login
          </button>
        </form>
      </div>
    );
  }

  // DASHBOARD VIEW
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row pt-20">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-emerald-900 text-emerald-100 flex-shrink-0 md:min-h-screen p-6 shadow-xl z-10">
        <div className="mb-8">
          <h2 className="font-serif font-bold text-2xl text-white">Admin<span className="text-amber-500">Panel</span></h2>
          <p className="text-xs opacity-60 uppercase tracking-widest mt-1">Nayi Kiran NGO</p>
        </div>
        <nav className="space-y-2">
          <button onClick={()=>setActiveTab('dashboard')} className={`w-full text-left px-4 py-3 rounded-xl font-medium flex items-center gap-3 transition-colors ${activeTab==='dashboard' ? 'bg-white text-emerald-900' : 'hover:bg-emerald-800 text-emerald-100'}`}>
            <LayoutDashboard className="h-4 w-4"/> Dashboard
          </button>
          <button onClick={()=>setActiveTab('campaigns')} className={`w-full text-left px-4 py-3 rounded-xl font-medium flex items-center gap-3 transition-colors ${activeTab==='campaigns' ? 'bg-white text-emerald-900' : 'hover:bg-emerald-800 text-emerald-100'}`}>
            <Megaphone className="h-4 w-4"/> Campaigns
          </button>
          <button onClick={()=>setActiveTab('volunteers')} className={`w-full text-left px-4 py-3 rounded-xl font-medium flex items-center gap-3 transition-colors ${activeTab==='volunteers' ? 'bg-white text-emerald-900' : 'hover:bg-emerald-800 text-emerald-100'}`}>
            <Users className="h-4 w-4"/> Volunteers
          </button>
        </nav>
        <div className="mt-12 pt-6 border-t border-emerald-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center font-bold text-emerald-900 text-xs">
              {user.email ? user.email[0].toUpperCase() : 'A'}
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-sm truncate text-white">{user.email}</p>
              <p className="text-[10px] opacity-60">Administrator</p>
            </div>
          </div>
          <button onClick={() => signOut(auth)} className="flex items-center gap-2 text-xs text-red-300 hover:text-white transition-colors"><LogOut className="h-3 w-3"/> Sign Out</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        
        {/* TAB: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="animate-fade-in-up">
            <h1 className="text-3xl font-serif font-bold text-emerald-950 mb-8">Overview</h1>
            
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                <div className="flex justify-between mb-4"><h4 className="text-xs font-bold uppercase text-stone-400 tracking-wider">Total Raised</h4><DollarSign className="h-5 w-5 text-emerald-600"/></div>
                <p className="text-3xl font-bold text-emerald-900">₹{donations.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0).toLocaleString()}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                <div className="flex justify-between mb-4"><h4 className="text-xs font-bold uppercase text-stone-400 tracking-wider">Active Volunteers</h4><Users className="h-5 w-5 text-amber-500"/></div>
                <p className="text-3xl font-bold text-emerald-900">{volunteers.length}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                <div className="flex justify-between mb-4"><h4 className="text-xs font-bold uppercase text-stone-400 tracking-wider">Active Campaigns</h4><Megaphone className="h-5 w-5 text-blue-500"/></div>
                <p className="text-3xl font-bold text-emerald-900">{campaigns.length}</p>
              </div>
            </div>

            {/* Recent Donations */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
              <div className="p-6 border-b border-stone-100"><h3 className="font-bold text-lg text-emerald-950">Recent Donations</h3></div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-stone-50 text-stone-500 uppercase text-xs font-bold">
                    <tr><th className="px-6 py-4">Donor</th><th className="px-6 py-4">Amount</th><th className="px-6 py-4">Campaign</th><th className="px-6 py-4">Date</th></tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {donations.map((d) => (
                      <tr key={d.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-emerald-900">{d.name || 'Anonymous'}</td>
                        <td className="px-6 py-4 font-medium">₹{Number(d.amount).toLocaleString()}</td>
                        <td className="px-6 py-4 text-stone-500">{d.campaignTitle || 'General'}</td>
                        <td className="px-6 py-4 flex items-center gap-2 text-stone-400"><Calendar className="h-3 w-3"/> {d.date?.seconds ? new Date(d.date.seconds * 1000).toLocaleDateString() : 'Recent'}</td>
                      </tr>
                    ))}
                    {donations.length === 0 && <tr><td colSpan="4" className="p-8 text-center text-stone-400">No donations yet.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB: CAMPAIGNS */}
        {activeTab === 'campaigns' && (
          <div className="animate-fade-in-up">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-serif font-bold text-emerald-950">Campaign Management</h1>
              <button onClick={() => setIsModalOpen(true)} className="bg-emerald-900 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-emerald-800 shadow-lg transition-all">
                <Plus className="h-4 w-4" /> Add New
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {campaigns.map((c) => (
                <div key={c.id} className="bg-white p-6 rounded-2xl border border-stone-100 flex flex-col md:flex-row gap-6 items-start shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-full md:w-32 h-32 rounded-xl bg-stone-100 overflow-hidden flex-shrink-0">
                    {c.image ? <img src={c.image} alt="Campaign" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-stone-300"><Megaphone/></div>}
                  </div>
                  <div className="flex-1 w-full">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-emerald-950">{c.title}</h3>
                        <p className="text-sm text-stone-500 flex items-center gap-1 mt-1"><MapPin className="h-3 w-3"/> {c.location}</p>
                      </div>
                      <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-xs font-bold uppercase">{c.category}</span>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs font-bold text-stone-500 mb-1">
                        <span>Raised: ₹{c.raised?.toLocaleString()}</span>
                        <span>Goal: ₹{c.goal?.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-stone-100 rounded-full h-2">
                        <div className="bg-emerald-500 h-2 rounded-full transition-all duration-500" style={{ width: `${Math.min((c.raised/c.goal)*100, 100)}%` }}></div>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteCampaign(c.id)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-colors self-center" title="Delete Campaign">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))}
              {campaigns.length === 0 && <div className="text-center py-12 text-stone-400 bg-white rounded-2xl border border-dashed border-stone-200">No active campaigns. Click 'Add New' to start.</div>}
            </div>
          </div>
        )}

        {/* TAB: VOLUNTEERS */}
        {activeTab === 'volunteers' && (
          <div className="animate-fade-in-up">
            <h1 className="text-3xl font-serif font-bold text-emerald-950 mb-8">Volunteer Applications</h1>
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-stone-50 text-stone-500 uppercase text-xs font-bold">
                    <tr>
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Contact</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {volunteers.map((v) => (
                      <tr key={v.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-emerald-900">{v.firstName} {v.lastName}</td>
                        <td className="px-6 py-4">{v.phone}</td>
                        <td className="px-6 py-4"><span className="bg-amber-50 text-amber-700 px-2 py-1 rounded text-xs font-bold">{v.role}</span></td>
                        <td className="px-6 py-4 text-stone-400 text-xs">{v.date?.seconds ? new Date(v.date.seconds * 1000).toLocaleDateString() : 'Recent'}</td>
                        <td className="px-6 py-4 text-stone-500 max-w-xs truncate" title={v.message}>{v.message}</td>
                      </tr>
                    ))}
                    {volunteers.length === 0 && <tr><td colSpan="5" className="p-12 text-center text-stone-400">No applications received yet.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* --- MODAL: CREATE CAMPAIGN --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-emerald-950/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg relative z-10 shadow-2xl animate-fade-in-up max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 p-2 hover:bg-stone-100 rounded-full transition-colors"><X className="h-5 w-5"/></button>
            <h2 className="text-2xl font-serif font-bold text-emerald-950 mb-6">Create New Campaign</h2>
            <form onSubmit={handleAddCampaign} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-stone-400">Title</label>
                <input required type="text" value={newCampaign.title} onChange={e=>setNewCampaign({...newCampaign, title: e.target.value})} className="w-full border border-stone-200 p-3 rounded-xl outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. Winter Relief"/>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-stone-400">Location</label>
                  <input required type="text" value={newCampaign.location} onChange={e=>setNewCampaign({...newCampaign, location: e.target.value})} className="w-full border border-stone-200 p-3 rounded-xl outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. Delhi"/>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-stone-400">Goal Amount (₹)</label>
                  <input required type="number" value={newCampaign.goal} onChange={e=>setNewCampaign({...newCampaign, goal: e.target.value})} className="w-full border border-stone-200 p-3 rounded-xl outline-none focus:border-emerald-500 transition-colors" placeholder="50000"/>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-stone-400">Image URL</label>
                <input required type="text" value={newCampaign.image} onChange={e=>setNewCampaign({...newCampaign, image: e.target.value})} className="w-full border border-stone-200 p-3 rounded-xl outline-none focus:border-emerald-500 transition-colors" placeholder="https://images.unsplash.com/..."/>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-stone-400">Category</label>
                <select value={newCampaign.category} onChange={e=>setNewCampaign({...newCampaign, category: e.target.value})} className="w-full border border-stone-200 p-3 rounded-xl outline-none focus:border-emerald-500 bg-white transition-colors">
                  <option>General</option>
                  <option>Urgent</option>
                  <option>Education</option>
                  <option>Health</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-stone-400">Description</label>
                <textarea required rows="3" value={newCampaign.desc} onChange={e=>setNewCampaign({...newCampaign, desc: e.target.value})} className="w-full border border-stone-200 p-3 rounded-xl outline-none focus:border-emerald-500 transition-colors" placeholder="Explain the cause..."></textarea>
              </div>
              <button className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-800 shadow-xl shadow-emerald-900/20 transition-all">Launch Campaign</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}