import { CheckCircle } from "lucide-react";

interface TestSeriesProps {
  title: string;
  isNew?: boolean;
  features: string[];
  originalPrice: string | number;
  price: string | number;
  colorTheme?: "blue" | "green";
  onExplore: () => void;
  disabled?: boolean;
}

/* Course → Image Mapping (NO course removed) */
/* Course → Image Mapping (NO logic change) */
/* Course → Image Mapping (exact + safe variants, NO logic change) */
/* Course → Image Mapping (course-matched images, NO logic change) */
const courseImages: Record<string, string> = {
  // Aditya / General Exam
  "NewAditya Test":
    "https://images.unsplash.com/photo-1588072432836-e10032774350",

  // SSC – General Awareness
  "General Awareness for SSC":
    "https://images.unsplash.com/photo-1513258496099-48168024aec0",

  // NEET Biology – Booster
  "NewNEET Biology Booster":
    "https://images.unsplash.com/photo-1530026405186-ed1f139313f8",

  // Physics – JEE / NEET
  "NewPhysics Mastery 2026":
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d",

  // NEET Biology – Practice
  "NEET Biology Daily Practice":
    "https://images.unsplash.com/photo-1576086213369-97a306d36557",

  // JEE (Maths + Physics vibe)
  "JEE Test Series":
    "https://images.unsplash.com/photo-1509228468518-180dd4864904",

  // NEET (Medical / Doctor vibe)
  "NEET Test Series":
    "https://images.unsplash.com/photo-1580281657521-7e9c13c9c0b1",

  // fallback
  default:
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
};



const TestSeriesCard = ({
  title,
  isNew,
  features,
  originalPrice,
  price,
  disabled,
  onExplore,
}: TestSeriesProps) => {
  const image =
    courseImages[title] || courseImages["default"];

  return (
    <div className="relative group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full">

      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {isNew && (
          <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-lg">
            New
          </span>
        )}

        <h3 className="absolute bottom-4 left-4 right-4 text-white text-xl font-extrabold leading-snug">
          {title}
        </h3>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-sm text-slate-600 text-center mb-6">
          Boost your confidence and time management skills.
        </p>

        {/* Features */}
        <ul className="space-y-3 mb-6 flex-1">
          {features.map((feature, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm text-slate-700"
            >
              <CheckCircle
                size={18}
                className="text-emerald-500 shrink-0 mt-0.5"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Pricing */}
        <div className="text-center mb-5">
          <span className="text-slate-400 line-through mr-3 text-base">
            ₹{originalPrice}
          </span>
          <span className="text-emerald-600 text-3xl font-extrabold">
            ₹{price}
          </span>
        </div>

        {/* CTA */}
        <button
          onClick={onExplore}
          disabled={disabled}
          className={`w-full py-4 rounded-xl font-bold transition-all duration-300
            ${
              disabled
                ? "bg-slate-300 text-slate-600 cursor-not-allowed"
                : "bg-green-500  text-white hover:scale-105 active:scale-95 shadow-lg"
            }
          `}
        >
          {disabled ? "Already Enrolled" : "Explore Now"}
        </button>
      </div>
    </div>
  );
};

export default TestSeriesCard;
