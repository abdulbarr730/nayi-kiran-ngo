import Link from 'next/link';
import { 
  ArrowUpRight, Users, BookOpen, Sun, Heart, 
  Droplets, Stethoscope, ArrowRight, HelpCircle 
} from 'lucide-react';

export default function Home() {
  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-32 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-8 relative z-10">
             {/* Badge */}
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-widest border border-amber-200">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse"></span> Winter Relief Live
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-emerald-950 leading-[1.1]">
              Hope for <br/>
              <span className="italic text-amber-600 relative">Every Heart</span>
              <br/> in Delhi.
            </h1>
            
            <p className="text-lg text-stone-600 leading-relaxed max-w-md">
              We are a community-led movement in <strong>New Delhi</strong> ensuring no child sleeps hungry and no family sleeps cold.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/campaigns" 
                className="bg-emerald-900 text-white px-8 py-4 rounded-full font-bold hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-900/20 flex items-center gap-2"
              >
                View Campaigns <ArrowUpRight className="h-5 w-5" />
              </Link>
              <Link 
                href="/volunteer" 
                className="px-8 py-4 rounded-full font-bold text-emerald-900 border border-emerald-900/20 hover:bg-emerald-50 transition-colors"
              >
                Join Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070" 
                alt="Happy Indian children" 
                className="w-full h-[600px] object-cover" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT STATS (Overlapping) */}
      <section className="py-20 bg-emerald-900 text-white rounded-t-[3rem] -mt-20 relative z-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-emerald-800">
          <div className="p-6">
            <div className="flex justify-center mb-4"><Users className="h-8 w-8 text-amber-400" /></div>
            <h3 className="text-4xl font-serif font-bold mb-1">12,000+</h3>
            <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Meals Served</p>
          </div>
          <div className="p-6">
            <div className="flex justify-center mb-4"><Sun className="h-8 w-8 text-amber-400" /></div>
            <h3 className="text-4xl font-serif font-bold mb-1">4,500</h3>
            <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Blankets Given</p>
          </div>
          <div className="p-6">
            <div className="flex justify-center mb-4"><BookOpen className="h-8 w-8 text-amber-400" /></div>
            <h3 className="text-4xl font-serif font-bold mb-1">850+</h3>
            <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Kids in School</p>
          </div>
          <div className="p-6">
            <div className="flex justify-center mb-4"><Heart className="h-8 w-8 text-amber-400" /></div>
            <h3 className="text-4xl font-serif font-bold mb-1">₹33L+</h3>
            <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Funds Raised</p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT / MISSION SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-100 rounded-full -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?q=80&w=2070" 
                alt="Volunteers working in Delhi" 
                className="rounded-[2rem] shadow-2xl w-full object-cover h-[500px]" 
              />
              <div className="absolute bottom-8 right-8 bg-white p-6 rounded-xl shadow-xl max-w-xs border-l-4 border-amber-500">
                <p className="font-serif italic text-emerald-900 text-lg">"We don't provide charity. We provide a stepping stone to dignity."</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest">Who We Are</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 leading-tight">
                Born in the streets of <br/><span className="text-emerald-700">Old Delhi.</span>
              </h3>
              <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
                <p>
                  Nayi Kiran Foundation started in 2018 when a group of university going students decided to do something about the food wastage at local weddings. 
                </p>
                <p>
                  What began as a midnight food run has evolved into a comprehensive support system for the National Capital Region's most vulnerable. From <strong>Seemapuri</strong> to <strong>Yamuna Khadar</strong>, our footprint is growing, but our mission remains simple: serve with love.
                </p>
              </div>
              
              <div className="flex gap-4 pt-4">
                <Link href="/about" className="text-emerald-900 font-bold border-b-2 border-amber-500 pb-1 hover:text-amber-600 transition-colors">
                  Read Our Full Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR PILLARS */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-3">Our Focus Areas</h2>
            <h3 className="text-4xl font-serif font-bold text-emerald-950">Holistic Development</h3>
            <p className="text-stone-500 mt-4 text-lg">We believe in tackling poverty from multiple angles simultaneously.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="bg-white p-8 rounded-3xl border border-stone-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <BookOpen className="h-7 w-7 text-blue-600" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-emerald-950 mb-3">Education</h4>
              <p className="text-stone-600 leading-relaxed">
                Running 'Pathshalas' under flyovers and in slums to ensure first-generation learners get basic literacy and digital skills.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white p-8 rounded-3xl border border-stone-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-100 transition-colors">
                <Stethoscope className="h-7 w-7 text-rose-600" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-emerald-950 mb-3">Healthcare</h4>
              <p className="text-stone-600 leading-relaxed">
                Organizing monthly medical camps, providing menstrual hygiene kits, and facilitating cataract surgeries for the elderly.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white p-8 rounded-3xl border border-stone-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-100 transition-colors">
                <Droplets className="h-7 w-7 text-amber-600" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-emerald-950 mb-3">Essentials</h4>
              <p className="text-stone-600 leading-relaxed">
                Immediate relief through food distribution (Langars), winter blankets, and clean water access in unauthorized colonies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIAL / IMPACT STORY */}
      <section className="py-24 bg-emerald-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-3xl opacity-50 -mr-20 -mt-20"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
               <div className="flex items-center gap-4 mb-8">
                 <img src="https://randomuser.me/api/portraits/women/45.jpg" alt="Donor" className="w-16 h-16 rounded-full border-2 border-amber-400" />
                 <div>
                   <p className="font-bold text-lg">Priya Malhotra</p>
                   <p className="text-emerald-300 text-sm">Regular Donor since 2020</p>
                 </div>
               </div>
               <h3 className="text-3xl md:text-4xl font-serif leading-snug mb-6">
                 "I used to worry about where my money was going. With Nayi Kiran, I get photos of the exact child my donation helped. The transparency is unmatched."
               </h3>
               <Link href="/campaigns" className="inline-flex items-center gap-2 text-amber-400 font-bold hover:text-amber-300 transition-colors">
                 See our financial reports <ArrowRight className="h-4 w-4" />
               </Link>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="aspect-video bg-stone-200 rounded-2xl overflow-hidden shadow-2xl border-4 border-emerald-800/50">
                <img src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070" alt="Distribution drive" className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group hover:bg-black/10 transition-colors cursor-pointer">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-emerald-900 border-b-[10px] border-b-transparent ml-1"></div>
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-emerald-300 mt-4">Watch: Our recent distribution drive in Okhla</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ / TRUST SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-emerald-950">Common Questions</h2>
          </div>
          <div className="space-y-6">
            <div className="border border-stone-200 rounded-2xl p-6 hover:border-amber-500 transition-colors cursor-pointer">
              <h4 className="font-bold text-lg text-emerald-900 flex items-center gap-3">
                <HelpCircle className="h-5 w-5 text-amber-500" />
                Is my donation tax-exempt?
              </h4>
              <p className="text-stone-600 mt-2 ml-8">Yes. Nayi Kiran Foundation is registered under Section 80G of the Income Tax Act. You will receive a tax exemption certificate within 48 hours of your donation.</p>
            </div>
            <div className="border border-stone-200 rounded-2xl p-6 hover:border-amber-500 transition-colors cursor-pointer">
              <h4 className="font-bold text-lg text-emerald-900 flex items-center gap-3">
                <HelpCircle className="h-5 w-5 text-amber-500" />
                Can I visit the project sites?
              </h4>
              <p className="text-stone-600 mt-2 ml-8">Absolutely. We encourage donors to visit our 'Pathshalas' and distribution centers. Please contact our coordinator Abdul Barr to schedule a visit.</p>
            </div>
            <div className="border border-stone-200 rounded-2xl p-6 hover:border-amber-500 transition-colors cursor-pointer">
              <h4 className="font-bold text-lg text-emerald-900 flex items-center gap-3">
                <HelpCircle className="h-5 w-5 text-amber-500" />
                Do you accept material donations?
              </h4>
              <p className="text-stone-600 mt-2 ml-8">Yes, but we only accept clothes in good condition, dry ration, and books. We currently do not have the logistics to pick up furniture.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-24 bg-stone-100 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold text-emerald-950 mb-6">Ready to make a difference?</h2>
          <p className="text-lg text-stone-600 mb-10">Whether you can spare ₹500 or 5 hours of your time, Delhi needs you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/campaigns" className="bg-amber-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-600 transition-all shadow-xl shadow-amber-500/20">
              Donate Now
            </Link>
            <Link href="/volunteer" className="bg-white text-emerald-900 px-10 py-4 rounded-full font-bold text-lg border border-emerald-900/10 hover:bg-emerald-50 transition-all">
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}