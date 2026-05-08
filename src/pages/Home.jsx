import React, { useState } from "react";

function Home() {
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <div className="min-h-screen bg-[#050c1c] text-slate-200 selection:bg-[#00b894]/30 selection:text-white">
      {/* 
          GLOW ELEMENTS: 
          These add depth and break the "flat" AI look. 
      */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#00b894]/10 blur-[120px] rounded-full -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-600/10 blur-[100px] rounded-full -z-10" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00b894]/10 border border-[#00b894]/20 text-[#00b894] text-xs font-bold tracking-widest uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00b894] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00b894]"></span>
              </span>
              Vushtrri's Tech Core
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] text-white">
              UNITY <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00b894] to-blue-400">TECH HUB</span>
            </h1>
            <p className="max-w-xl text-lg text-slate-400 leading-relaxed font-light">
              Kosovo’s premier academy isn't just about code. It's about 
              <span className="text-white"> hands‑on mastery</span>, 
              modern facilities, and a community that turns curiosity into careers.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-10 py-4 rounded-2xl bg-[#00b894] text-[#050c1c] font-black hover:scale-105 hover:shadow-[0_20px_40px_-10px_rgba(0,184,148,0.4)] transition-all duration-300 uppercase italic">
                Get Started
              </button>
              <button className="px-10 py-4 rounded-2xl border border-slate-700 font-bold hover:bg-slate-800 transition-all uppercase italic text-sm tracking-widest">
                Our Story
              </button>
            </div>
          </div>

          {/* MOCKUP / TECH ELEMENT (Visual "Cool Stuff") */}
          <div className="relative group">
            <div className="absolute inset-0 bg-[#00b894]/20 blur-[80px] group-hover:bg-[#00b894]/30 transition-all"></div>
            <div className="relative bg-slate-900/50 backdrop-blur-xl border border-white/10 p-2 rounded-[2.5rem] shadow-2xl overflow-hidden">
                <div className="bg-[#050c1c] rounded-[2rem] p-8 aspect-video flex flex-col justify-between border border-white/5">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                    </div>
                    <div className="font-mono text-blue-400 text-sm md:text-base space-y-2">
                        <p className="opacity-50">// Building the future in Vushtrri</p>
                        <p><span className="text-[#00b894]">const</span> hub = "Unity Tech Hub";</p>
                        <p><span className="text-[#00b894]">status</span> = "Enrolling Professionals...";</p>
                        <p className="animate-pulse">_</p>
                    </div>
                    <div className="flex justify-end italic text-[#00b894] font-black opacity-20">U-HUB 2026</div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- DASHBOARD STATS BAR --- */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#0d1a33] border border-white/5 p-8 rounded-3xl">
           <div className="text-center">
             <div className="text-3xl font-black text-white">2021</div>
             <div className="text-[10px] uppercase tracking-widest text-[#00b894]">Established</div>
           </div>
           <div className="text-center">
             <div className="text-3xl font-black text-white">500+</div>
             <div className="text-[10px] uppercase tracking-widest text-[#00b894]">Graduates</div>
           </div>
           <div className="text-center">
             <div className="text-3xl font-black text-white">15+</div>
             <div className="text-[10px] uppercase tracking-widest text-[#00b894]">Courses</div>
           </div>
           <div className="text-center">
             <div className="text-3xl font-black text-white">100%</div>
             <div className="text-[10px] uppercase tracking-widest text-[#00b894]">Practical</div>
           </div>
        </div>
      </section>

      {/* --- WHO WE ARE (Interactive/Modern Layout) --- */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-7 space-y-12">
            <div>
                <h2 className="text-sm font-black text-[#00b894] uppercase tracking-[0.4em] mb-4">Origins</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Cornerstone of <br/>Digital Education.</h3>
                <p className="text-slate-400 text-lg leading-relaxed">
                    Founded in 2021, <span className="text-white">Unity Tech Hub</span> has become a cornerstone of digital 
                    education in Kosovo. Our mission is to make technology accessible, 
                    inspiring, and practical for everyone.
                </p>
            </div>
            
            {/* STAGGERED INFO CARDS */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="p-8 bg-[#0d1a33] rounded-3xl border-l-4 border-[#00b894]">
                    <h4 className="text-white font-bold mb-2 uppercase italic">Industry Ready</h4>
                    <p className="text-slate-500 text-sm">Bridges the gap between classroom theory and real-world industrial demands.</p>
                </div>
                <div className="p-8 bg-[#0d1a33] rounded-3xl mt-6">
                    <h4 className="text-white font-bold mb-2 uppercase italic">Ecosystem</h4>
                    <p className="text-slate-500 text-sm">Building a strong local network that connects education with top tech firms.</p>
                </div>
            </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-br from-[#132347] to-[#050c1c] p-10 rounded-[3rem] border border-white/5 relative">
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#00b894] rounded-full flex items-center justify-center text-black font-black text-2xl -rotate-12 shadow-xl shadow-[#00b894]/20">
               MAP
            </div>
            <h3 className="text-2xl font-bold text-white mb-6 tracking-tighter">THE LOCATION</h3>
            <div className="space-y-6">
                <div className="flex gap-4">
                    <span className="text-[#00b894] font-bold">📍</span>
                    <p className="text-slate-300">Rruga Deshmoret e Kombit,<br/>Vushtrri, Kosovo</p>
                </div>
                <hr className="border-white/5" />
                <p className="text-slate-500 text-sm leading-relaxed">
                    Situated in the center of Vushtrri, our hub is surrounded by innovation. 
                    Modern labs, collaborative workshops, and direct access to local tech companies.
                </p>
                <button className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-xs font-black uppercase tracking-widest transition-all">
                    Open in Google Maps
                </button>
            </div>
        </div>
      </section>

      {/* --- VISION SECTION (The "Dark" Hero) --- */}
      <section className="bg-[#0d1a33] py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#00b894_1px,transparent_1px)] [background-size:40px_40px] opacity-10"></div>
        <div className="max-w-4xl mx-auto relative">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8">BUILD, DESIGN, <span className="text-[#00b894]">LEAD.</span></h2>
            <p className="text-slate-400 text-xl leading-relaxed font-light">
                We envision Kosovo as a hub of innovation — where every learner has the tools 
                 to shape their community. Unity Tech Hub connects people with opportunities 
                 that matter.
            </p>
        </div>
      </section>

      {/* --- FOOTER CTA --- */}
      <footer className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter italic uppercase">
            Join the <br/>
            <span className="text-[#00b894]">Movement</span>
        </h2>
        <p className="text-slate-500 mb-12 max-w-lg mx-auto">
            Be part of Kosovo’s digital future. Visit our campus or reach out 
            to start your journey.
        </p>
        <button className="px-16 py-6 rounded-full bg-white text-[#050c1c] font-black hover:bg-[#00b894] transition-all duration-500 text-lg uppercase italic shadow-2xl">
          Contact the Hub
        </button>
        <div className="mt-20 pt-10 border-t border-white/5 text-slate-600 text-[10px] uppercase tracking-[0.5em]">
            Unity Tech Hub © 2026 // Vushtrri, Kosovo
        </div>
      </footer>
    </div>
  );
}

export default Home;