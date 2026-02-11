import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Star, Zap } from 'lucide-react';

const SocialProof = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-[#c4550e] min-h-screen flex items-center justify-center p-4">
      {/* MAIN WHITE BORDER CONTAINER */}
      <div className="max-w-7xl w-full mx-auto bg-white rounded-[48px] shadow-2xl overflow-hidden border-[12px] border-white ring-1 ring-black/5">
        
        {/* INNER CONTENT AREA (Orange Background) */}
        <div className="bg-[#c4550e] rounded-[36px] p-8 md:p-16 lg:p-24 relative overflow-hidden">
          
          {/* Decorative Background Glows */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-400/20 rounded-full blur-[120px] -mr-64 -mt-64" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-black/10 rounded-full blur-[120px] -ml-64 -mb-64" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">

            {/* -------- LEFT : TOPPERS -------- */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[11px] font-bold text-white uppercase tracking-[0.2em] mb-8">
                <Star size={14} className="fill-orange-400 text-orange-400" />
                2025 JEE Success Stories
              </div>

              <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter mb-8 leading-[0.9] drop-shadow-sm">
                Real Results. <br />
                <span className="text-orange-200">Real Toppers.</span>
              </h2>

              {/* TOPPER CARDS */}
              <div className="grid grid-cols-3 gap-4 md:gap-6 mb-12">
                {[
                  { 
                    name: "Shalni Yadav", 
                    rank: "AIR 42", 
                    exam: "JEE", 
                    img: "https://images.rawpixel.com/image_png_social_portrait/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA5L3Jhd3BpeGVsX29mZmljZV8zMV9waG90b19vZl95b3VuZ19naXJsX3dpdGhfc3R1ZGVudF9zbWFsbF9iYWdfYV85ZTdhZDUyOS02Zjk1LTQyMTUtOThkNi0yYTllMzRkZTAyZDkucG5n.png",
                    color: "bg-[#0B4F97]" 
                  },
                  { 
                    name: "Pallvi Vaskar", 
                    rank: "AIR 218", 
                    exam: "NEET", 
                    img: "https://tse3.mm.bing.net/th/id/OIP.JXovGmhCauS1tgh3o7LbCgHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3",
                    color: "bg-rose-500" 
                  },
                  { 
                    name: "Nidhi Yadav", 
                    rank: "AIR 129", 
                    exam: "SSC", 
                    img: "https://th.bing.com/th/id/OIP.GRBrKLEGbU1DvpQAtkSNLAHaHa?w=197&h=198&c=7&r=0&o=7&pid=1.7&rm=3",
                    color: "bg-orange-500" 
                  },
                ].map((topper, i) => (
                  <div key={i} className="group">
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border-4 border-white shadow-xl group-hover:scale-105 transition-all duration-500 bg-slate-200">
                      <img
                        src={topper.img}
                        alt={topper.name}
                        className={`w-full h-full object-cover ${i === 0 ? '' : 'grayscale hover:grayscale-0'} transition-all duration-700`}
                      />
                      <div className={`absolute bottom-2 right-2 px-2 py-1 ${topper.color} rounded-lg border border-white/50 text-white shadow-lg`}>
                        <p className="text-[10px] font-black">{topper.rank}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-center text-white font-bold text-sm">{topper.name.split(" ")[0]}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-6 border-t border-white/10 pt-8">
                {["Syllabus-Aligned", "Pattern-Accurate"].map((label, i) => (
                  <div key={i} className="flex items-center gap-2 text-[10px] font-black text-orange-50 uppercase tracking-widest">
                    <CheckCircle size={14} className="text-orange-300" /> {label}
                  </div>
                ))}
              </div>
            </div>

            {/* -------- RIGHT : ACTION CARD -------- */}
            <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-slate-100">
              <div className="space-y-8">
                <div>
                  <h3 className="text-slate-400 font-black uppercase tracking-[0.2em] text-xs mb-2">Practice Smarter</h3>
                  <h2 className="text-4xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight">
                    Don't leave your <span className="text-[#c4550e]">Rank</span> to chance.
                  </h2>
                </div>

                <div className="flex items-center gap-5 p-4 bg-orange-50 rounded-2xl border border-orange-100">
                  <div className="w-12 h-12 bg-[#c4550e] rounded-xl flex items-center justify-center text-white shadow-lg flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <p className="text-slate-600 font-medium text-sm leading-snug">
                    <span className="text-slate-900 font-bold block">15 Days Left.</span>
                    Every mock test you take now increases your percentile.
                  </p>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={() => navigate('/signup')}
                    className="w-full py-5 bg-[#c4550e] hover:bg-[#a3440b] text-white rounded-2xl font-black text-xl shadow-lg shadow-orange-700/20 transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    Start Practice <ArrowRight />
                  </button>
                  <button className="w-full py-5 bg-white text-[#0B4F97] rounded-2xl font-bold text-lg border-2 border-[#0B4F97]/10 hover:bg-slate-50 transition-all">
                    Explore Test Series
                  </button>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <img key={i} className="w-8 h-8 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?img=${i+20}`} alt="avatar" />
                    ))}
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Trusted by 200,000+ Aspirants
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* STATS STRIP */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {v: "2L+", l: "Students"}, {v: "18K+", l: "Selections"}, 
              {v: "1200+", l: "Mock Tests"}, {v: "99%", l: "Accuracy"}
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-black text-white">{s.v}</p>
                <p className="text-[10px] text-orange-200 font-black uppercase tracking-widest">{s.l}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default SocialProof;