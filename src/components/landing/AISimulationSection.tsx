import React from "react";
import {
  MousePointer2,
  Clock,
  FileText,
  BarChart3,
  PieChart as PieChartIcon,
  AlertCircle,
  CheckCircle,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AISimulationSection = () => {
    const navigate = useNavigate();
  return (
    <section className="py-20 bg-[#c4550e] min-h-screen flex items-center justify-center p-4">
      {/* MAIN WHITE BORDER CONTAINER */}
      <div className="max-w-7xl w-full mx-auto bg-white rounded-[48px] shadow-2xl overflow-hidden border-[12px] border-white ring-1 ring-black/5">
        {/* INNER CONTENT AREA (Gradient Orange) */}
        <div className="bg-gradient-to-br from-[#c4550e] via-[#d9732b] to-[#9b4e0a] rounded-[36px] p-8 md:p-16 lg:p-20 relative overflow-hidden">
          {/* Floating Decorative Elements */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/20 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2" />

          {/* ================= SECTION 1: AI ANALYTICS ================= */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32 relative z-10">
            {/* Left: Copy */}
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black text-white uppercase tracking-[0.25em] mb-8">
                <Zap size={14} className="text-orange-300 fill-orange-300" />
                Precision Analytics Engine
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-white leading-[0.95] mb-8 tracking-tighter">
                AI That Doesn't Just <br />
                <span className="text-orange-200 underline decoration-white/20 underline-offset-8">
                  Check Answers.
                </span>
              </h2>

              <p className="text-lg text-orange-50/90 mb-12 leading-relaxed font-medium max-w-xl">
                Our proprietary AI deep-dives into your performance metrics to
                isolate concept gaps, time pressure bottlenecks, and OMR risks.
              </p>

              <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-12">
                {[
                  {
                    title: "Mistake Audit",
                    desc: "Identify repeated patterns",
                  },
                  {
                    title: "Speed Balance",
                    desc: "Accuracy vs Velocity ratio",
                  },
                  { title: "OMR Risk", desc: "Avoid bubbling errors" },
                  { title: "Revision Path", desc: "Smart direction" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="mt-1 w-2 h-2 rounded-full bg-orange-300 shrink-0" />
                    <div>
                      <p className="text-sm font-black text-white leading-none mb-1">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-orange-200/70 font-bold uppercase tracking-wider">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-white text-[#c4550e] rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all active:scale-95">
                  Explore Analytics
                </button>
                <button className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-black text-xs uppercase tracking-widest backdrop-blur-md hover:bg-white/20 transition-all">
                  View Sample Report
                </button>
              </div>
            </div>

            {/* Right: Dashboard Visual (Figma-Style Card) */}
            <div className="order-1 lg:order-2 relative">
              <div className="bg-white rounded-[40px] shadow-3xl p-8 lg:p-10 border border-slate-100 relative z-10">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-xl font-black text-slate-800 tracking-tighter flex items-center gap-2">
                    <BarChart3 className="text-orange-500" size={20} />
                    Performance Audit
                  </h3>
                  <div className="px-3 py-1 bg-orange-50 text-orange-600 text-[10px] font-black rounded-full uppercase">
                    Live Sync
                  </div>
                </div>

                <div className="space-y-10">
                  <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                    <div className="flex items-end justify-between mb-4">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        Composite Score
                      </p>
                      <p className="text-3xl font-black text-slate-800">
                        482{" "}
                        <span className="text-sm text-slate-400">/ 720</span>
                      </p>
                    </div>
                    <div className="h-4 bg-white rounded-full p-1 shadow-inner border border-slate-200">
                      <div
                        className="h-full bg-gradient-to-r from-orange-400 to-[#c4550e] rounded-full"
                        style={{ width: "68%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    {[
                      { label: "Accuracy", val: "68%", color: "bg-orange-500" },
                      { label: "Time Eff.", val: "91%", color: "bg-slate-800" },
                    ].map((m, i) => (
                      <div key={i}>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">
                          {m.label}
                        </p>
                        <p className="text-2xl font-black text-slate-800 mb-2">
                          {m.val}
                        </p>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${m.color}`}
                            style={{ width: m.val }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Micro-Card */}
              <div className="absolute -bottom-6 -left-6 lg:-left-12 bg-slate-900 text-white rounded-3xl p-6 shadow-2xl z-20 max-w-[200px] border border-white/10 animate-bounce-slow">
                <PieChartIcon size={24} className="text-orange-400 mb-4" />
                <p className="text-[9px] font-black uppercase tracking-widest opacity-60 mb-1">
                  Error Breakdown
                </p>
                <p className="text-lg font-black leading-tight">
                  74% Avoidable Mistakes
                </p>
              </div>
            </div>
          </div>

          {/* ================= SECTION 2: WORKFLOW ================= */}
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">
              Workflow That <span className="text-orange-200">Wins.</span>
            </h2>
            <p className="text-orange-50 font-medium max-w-2xl mx-auto opacity-80">
              We don't just give you questions. We simulate the exact
              environment of JEE and NEET to remove exam-day anxiety.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {[
              {
                title: "Official Interface",
                desc: "Same pixels, same rules.",
                icon: <MousePointer2 />,
              },
              {
                title: "Live Windows",
                desc: "Strict schedules. No pause.",
                icon: <Clock />,
              },
              {
                title: "Physical OMR",
                desc: "Master bubbling pressure.",
                icon: <FileText />,
              },
              {
                title: "AI Sync",
                desc: "Upload. Scan. Analyze.",
                icon: <ShieldCheck />,
              },
            ].map((s, i) => (
              <div
                key={i}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-[32px] p-8 text-center hover:bg-white hover:scale-105 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#c4550e] mx-auto mb-6 shadow-lg group-hover:bg-[#c4550e] group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-lg font-black text-white group-hover:text-slate-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-orange-100 group-hover:text-slate-500 font-bold uppercase tracking-wider leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          {/* FINAL SUMMARY BOX */}
          <div className="mt-20 bg-white rounded-[40px] p-10 lg:p-16 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <BarChart3 size={120} className="text-[#c4550e]" />
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
              <div className="max-w-xl">
                <h3 className="text-3xl font-black text-slate-900 mb-4">
                  The Verdict
                </h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Many students lose 30-60 marks not due to lack of knowledge,
                  but due to exam pressure and OMR mistakes. We fix that before
                  D-day.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <button onClick={()=>navigate("/login")} className="px-10 py-5 bg-[#c4550e] text-white rounded-2xl font-black text-lg shadow-xl hover:bg-amber-900 transition-all flex items-center justify-center gap-3">
                  Try Demo Test <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ArrowRight = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14m-7-7 7 7-7 7" />
  </svg>
);

export default AISimulationSection;
