import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle, Star } from "lucide-react";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#c4550e] pt-20">
      
      {/* Background panels */}
      <div className="absolute inset-0 hidden lg:flex">
        <div className="w-[45%] bg-[#c4550e]" />
        <div className="w-[55%] bg-[#fff4eb]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-12 items-center min-h-[85vh]">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-5 text-white py-16 lg:py-0">
            <div className="space-y-8">

              <span className="inline-block bg-gray-200  text-gray-900 px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase">
                Online Education Platform
              </span>

              <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
                A Classical <br />
                Education for <br />
                the <span className="text-[#ffd7b5]">Future</span>
              </h2>

              <p className="text-white/90 text-lg max-w-md leading-relaxed">
                We prepare you to engage in the world that is and help bring
                about a world that ought to be.
              </p>

              <ul className="space-y-4 pt-2">
                {[
                  "Fully Customizable",
                  "Minimalist & Modern",
                  "Figma Auto Layout",
                  "Organized Layers",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-semibold">
                    <span className="w-5 h-5 flex items-center justify-center rounded-md bg-white/20">
                      <CheckCircle size={14} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[32px] shadow-xl px-10 py-14 relative">

              <h1 className="text-4xl sm:text-5xl font-black text-slate-800 leading-tight mb-6">
                Practice That <br />
                Makes You <span className="text-[#f97316]">Exam-Ready</span>
              </h1>

              <p className="text-slate-500 text-lg max-w-xl mb-10">
                Not just test-ready. We bridge the gap between practice and the
                real exam experience.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button
                  onClick={() => navigate("/signup")}
                  className="px-8 py-4 bg-[#f97316] hover:bg-[#ea580c] text-white rounded-full font-bold text-lg shadow-lg transition flex items-center justify-center gap-3 active:scale-95"
                >
                  Get Started
                  <ArrowRight size={20} />
                </button>

                <button onClick={()=>{navigate("/signup")}} className="px-8 py-4 border-2 border-[#f97316] text-[#f97316] rounded-full font-bold text-lg hover:bg-orange-50 transition active:scale-95">
                  Try Demo Test
                </button>
              </div>

              {/* Trust section */}
              <div className="flex items-center gap-8 pt-8 border-t">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
                    >
                      <img
                        src={`https://i.pravatar.cc/100?u=${i}`}
                        alt="user"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full bg-[#f97316] flex items-center justify-center text-xs font-bold text-white border-2 border-white">
                    +10k
                  </div>
                </div>

                <div>
                  <div className="flex text-yellow-400 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Trusted by 10,000+ Students
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
