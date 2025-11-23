'use client';

import React, { useState, useEffect } from 'react';
import { db } from '../../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { MapPin, Heart, Search, ImageOff } from 'lucide-react';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Fetch campaigns from Firebase on load
  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'artifacts', 'nayi-kiran-default', 'public', 'data', 'campaigns'));
        if (!snapshot.empty) {
          setCampaigns(snapshot.docs.map(d => ({id: d.id, ...d.data()})));
        } else {
          // Fallback data if DB is empty
          setCampaigns([
            { 
              id: 1, 
              title: "Winter Relief 2025", 
              location: "Kashmere Gate", 
              // Fixed Image Link: A reliable Unsplash image for winter/resilience
              image: "https://images.unsplash.com/photo-1604156398253-79703053a849?q=80&w=2070&auto=format&fit=crop", 
              raised: 520000, 
              goal: 800000, 
              category: "Urgent" 
            },
            { 
              id: 2, 
              title: "Street to School", 
              location: "Yamuna Khadar", 
              image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=2066", 
              raised: 210000, 
              goal: 500000, 
              category: "Education" 
            },
            { 
              id: 3, 
              title: "Women's Hygiene", 
              location: "Seemapuri Slums", 
              image: "https://images.unsplash.com/photo-1708593341338-12a496b38909?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d29tZW4ncyUyMGh5Z2llbmUlMjBydXJhbHxlbnwwfHwwfHx8MA%3D%3D", 
              raised: 176000, 
              goal: 200000, 
              category: "Health" 
            }
          ]);
        }
      } catch (e) {
        console.error("Error fetching", e);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  const filteredCampaigns = campaigns.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="pt-32 pb-20 min-h-screen px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-serif font-bold text-emerald-950 mb-4">Active Projects</h1>
        <p className="text-stone-500 mb-8">
          Every rupee donated is tracked and transparent. Choose a cause close to your heart.
        </p>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 h-5 w-5" />
          <input 
            type="text" 
            placeholder="Search for a cause (e.g., Winter, Education)..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-full border border-stone-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none shadow-sm"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-20 text-stone-400">Loading campaigns...</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {filteredCampaigns.map((c) => (
            <div key={c.id} className="group bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col">
              <div className="relative h-64 overflow-hidden bg-stone-100">
                {/* SAFETY CHECK: If image exists, show it. If not, show placeholder. */}
                {c.image ? (
                  <img 
                    src={c.image} 
                    alt={c.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070"; // Fallback image
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-400">
                    <ImageOff className="h-10 w-10" />
                  </div>
                )}
                
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider text-emerald-900">
                  {c.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-600 uppercase tracking-wider mb-2">
                  <MapPin className="h-3 w-3" /> {c.location}
                </div>
                <h3 className="text-xl font-serif font-bold text-emerald-950 mb-3">{c.title}</h3>
                
                <div className="mt-auto space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-500 mb-2">
                      <span>Raised: ₹{c.raised?.toLocaleString()}</span>
                      <span>{Math.min(Math.round((c.raised/c.goal)*100), 100)}%</span>
                    </div>
                    <div className="w-full bg-stone-100 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{width: `${Math.min((c.raised/c.goal)*100, 100)}%`}}></div>
                    </div>
                  </div>
                  <button onClick={() => alert("This would open the payment gateway!")} className="w-full py-3 rounded-xl bg-emerald-50 text-emerald-900 font-bold hover:bg-emerald-900 hover:text-white transition-colors flex items-center justify-center gap-2">
                    Donate Now <Heart className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}