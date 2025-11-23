import React from 'react';
import { Quote } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-amber-600 font-bold tracking-widest uppercase text-xs">Our Story</span>
        <h1 className="text-5xl font-serif font-bold text-emerald-950 mt-4 mb-6">From a midnight thought<br/>to a movement.</h1>
      </div>

      <div className="prose prose-lg mx-auto text-stone-600">
        <p className="text-xl font-medium text-emerald-900 leading-relaxed mb-8">
          It started in the winter of 2018. A group of us university students were returning from a wedding in South Delhi, carrying plates of wasted food. We stopped at the ISBT flyover. That night changed everything.
        </p>
        
        <p className="mb-6">
          We realized that the gap between "too much" and "nothing at all" was often just a few kilometers. Nayi Kiran Foundation was born out of that realization. We didn't want to start another NGO that just collected funds; we wanted to build a supply chain of empathy.
        </p>

        <div className="my-12 bg-amber-50 p-8 md:p-12 rounded-[2rem] relative overflow-hidden">
          <Quote className="absolute top-8 left-8 text-amber-200 h-24 w-24 -z-10" />
          <p className="text-2xl font-serif italic text-emerald-950 relative z-10">
            "The true measure of a city isn't its metro lines or its skyscrapers, but how it treats those who sleep in its shadows."
          </p>
          <p className="mt-4 font-bold text-amber-600">— Abdul Barr, Founder</p>
        </div>

        <h3 className="text-3xl font-serif font-bold text-emerald-950 mt-12 mb-4">Our Philosophy</h3>
        <p className="mb-6">
          We operate on three core principles:
        </p>
        <ul className="list-disc pl-6 space-y-2 marker:text-amber-500">
          <li><strong>Dignity Over Charity:</strong> We don't 'distribute' to beneficiaries; we share with our community.</li>
          <li><strong>Radical Transparency:</strong> Every donor knows exactly where their money went.</li>
          <li><strong>Youth Leadership:</strong> We are run entirely by volunteers under the age of 30.</li>
        </ul>
      </div>
    </div>
  );
}