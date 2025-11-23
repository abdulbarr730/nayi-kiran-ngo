'use client';

import React, { useState } from 'react';
import { db } from '@/lib/firebase'; // Ensure this path matches your setup
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Send, Phone, Mail, CheckCircle, Loader2 } from 'lucide-react';

export default function VolunteerPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    role: 'Teaching (Weekends)',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Save to Firebase
      // Path: artifacts/{appId}/public/data/volunteers
      const appId = typeof __app_id !== 'undefined' ? __app_id : 'nayi-kiran-default';
      
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'volunteers'), {
        ...formData,
        status: 'pending',
        date: serverTimestamp()
      });

      setSuccess(true);
      setFormData({ firstName: '', lastName: '', phone: '', role: 'Teaching (Weekends)', message: '' });
    } catch (error) {
      console.error("Error submitting:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-stone-50 px-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Column: Info */}
        <div className="space-y-8">
          <h1 className="text-5xl font-serif font-bold text-emerald-950">Join the<br/>Ground Force.</h1>
          <p className="text-lg text-stone-600 leading-relaxed">
            We don't need your money here. We need your empathy, your time, and your hands. Nayi Kiran is built on the backs of 400+ volunteers who show up every weekend.
          </p>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 space-y-6">
            <h3 className="font-bold text-emerald-900 text-xl">Coordinator Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600"><Phone className="h-5 w-5"/></div>
                <div>
                  <p className="text-xs font-bold uppercase text-stone-400">Phone / WhatsApp</p>
                  <p className="font-bold text-emerald-900">+91 74799 34706</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600"><Mail className="h-5 w-5"/></div>
                <div>
                  <p className="text-xs font-bold uppercase text-stone-400">Email</p>
                  <p className="font-bold text-emerald-900">abdulbarr730@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden">
          {success ? (
            <div className="text-center py-20 animate-fade-in-up">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-emerald-950 mb-2">Application Received!</h3>
              <p className="text-stone-500">Abdul Barr will reach out to you shortly.</p>
              <button onClick={() => setSuccess(false)} className="mt-8 text-emerald-700 font-bold hover:underline">Submit another?</button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-serif font-bold text-emerald-950 mb-6">Volunteer Application</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-stone-400">First Name</label>
                    <input required name="firstName" value={formData.firstName} onChange={handleChange} type="text" className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-stone-400">Last Name</label>
                    <input required name="lastName" value={formData.lastName} onChange={handleChange} type="text" className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-stone-400">Phone Number</label>
                  <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+91" className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-stone-400">Preferred Role</label>
                  <select name="role" value={formData.role} onChange={handleChange} className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
                    <option>Teaching (Weekends)</option>
                    <option>Food Distribution (Night)</option>
                    <option>Social Media / Photography</option>
                    <option>Fundraising</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-stone-400">Why do you want to join?</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows="3" className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 outline-none transition-all"></textarea>
                </div>

                <button disabled={loading} className="w-full py-4 bg-emerald-900 text-white font-bold rounded-xl hover:bg-emerald-800 transition-all flex items-center justify-center gap-2 disabled:opacity-70">
                  {loading ? 'Sending...' : 'Submit Application'} {!loading && <Send className="h-4 w-4" />}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}