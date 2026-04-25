import React from "react";
import { CircleDot, Star, Users, ArrowRight, PlayCircle } from "lucide-react";

const TopSell = () => {
  return (
    <section className="py-16 bg-[#f8fafc] overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* --- Section Header --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="text-left">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
              Top Trending
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
              টপ সেলিং{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-500">
                কোর্সসমূহ
              </span>
            </h2>
            <p className="text-slate-600 max-w-xl text-lg">
              হাজারো শিক্ষার্থী তাদের ক্যারিয়ার গড়তে আমাদের এই বিশেষ কোর্সগুলো
              বেছে নিয়েছেন।
            </p>
          </div>
          <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all duration-300">
            সবগুলো দেখুন <ArrowRight size={20} />
          </button>
        </div>

        {/* --- Main Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 1. FEATURED LARGE CARD (Left) */}
          <div className="lg:col-span-8 group">
            <div className="relative bg-white rounded-4xl overflow-hidden shadow-2xl shadow-blue-100/50 border border-white h-full flex flex-col">
              {/* Image Area */}
              <div className="relative h-[250 md:h-100 overflow-hidden">
                <img
                  src="https://learning-bangladesh.sgp1.digitaloceanspaces.com/courses/SEPCF7NrLFxLtaJmEwjI3s8HJPpCfmUE.jpeg"
                  alt="AI Course"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase shadow-lg">
                    Bestseller
                  </span>
                  <span className="bg-white/90 backdrop-blur-md text-slate-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                    <CircleDot
                      size={12}
                      className="text-red-500 animate-pulse"
                    />{" "}
                    Pre-Recorded
                  </span>
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <PlayCircle size={60} className="text-white/80" />
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8 md:p-10 grow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-slate-400 text-sm flex items-center gap-1">
                    <Users size={14} /> ৪.৫ক+ শিক্ষার্থী
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors">
                  Content Creation & Passive Income with AI
                </h3>

                <div className="flex flex-wrap items-center justify-between gap-6 mt-6">
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-black text-slate-900">
                      ৳১৯৯৯
                    </span>
                    <span className="text-slate-400 line-through text-lg">
                      ৳৫০০০
                    </span>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center gap-2">
                    এনরোল করুন
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2. SIDE CARDS (Right) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Small Card 1 */}
            <div className="bg-white p-4 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 group hover:-translate-y-1 transition-all duration-300">
              <div className="flex gap-4">
                <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src="https://learning-bangladesh.sgp1.digitaloceanspaces.com/courses/cUeVbjtwOEHeYNSvl1sf2Rzy0qdbViwA.jpg"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Course"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-slate-800 leading-tight mb-2 group-hover:text-blue-600 line-clamp-2">
                    MidJourney & ChatGPT: AI Masterclass
                  </h4>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-blue-600 font-bold">৳৫০০০</span>
                    <span className="bg-blue-50 text-blue-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase">
                      Popular
                    </span>
                  </div>
                  <button className="text-sm font-bold text-slate-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                    বিস্তারিত <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Small Card 2 */}
            <div className="bg-white p-4 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 group hover:-translate-y-1 transition-all duration-300">
              <div className="flex gap-4">
                <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src="https://learning-bangladesh.sgp1.digitaloceanspaces.com/courses/enmYyrKDOe7afC8xb4oBCsJjriNOaZ21.jpg"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt="Course"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-slate-800 leading-tight mb-2 group-hover:text-blue-600 line-clamp-2">
                    Video Editing Masterclass: Zero to Hero
                  </h4>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-blue-600 font-bold">৳১৯৯৯</span>
                    <span className="text-slate-400 line-through text-xs">
                      ৳৫০০০
                    </span>
                  </div>
                  <button className="text-sm font-bold text-slate-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                    বিস্তারিত <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Trust Badge/Banner (Optional Extra) */}
            <div className="mt-auto bg-linear-to-br from-indigo-600 to-blue-700 p-6 rounded-3xl text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <h5 className="font-bold mb-1">স্পেশাল অফার!</h5>
                <p className="text-blue-100 text-xs italic">
                  সব কোর্সে পাচ্ছেন বিশেষ ছাড়। লিমিটেড সময়ের জন্য।
                </p>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-20 transform rotate-12">
                <Users size={100} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSell;
