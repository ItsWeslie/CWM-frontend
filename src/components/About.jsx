import React from "react";
import { Target, Heart, Users } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Our Mission",
      description:
        "Simplify workflow management with CWM.",
    },
    {
      icon: <Heart className="h-8 w-8 text-amber-600" />,
      title: "Our Values",
      description:
        "Community first, unwavering security, and compassionate support for people.",
    },
    {
      icon: <Users className="h-8 w-8 text-emerald-600" />,
      title: "Our Community",
      description:
        "Connecting people to share resources, knowledge, and faith.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
            About Us
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Enabling smarter church management
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            Created by experts who know the challenges of today’s church
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20">
          {values.map((item, index) => (
            <div
              key={index}
              className="relative group p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-linear-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
              <div className="relative">
                <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 border border-slate-100 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 rounded-3xl overflow-hidden shadow-2xl relative bg-blue-900">
          <div className="absolute inset-0 opacity-20 bg-[url('/src/assets/images/handshake.jpg')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-blue-900/60 mix-blend-multiply"></div>
          <div className="relative px-8 py-20 md:p-24 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to transform?
            </h2>
            <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
              Join the growing network of churches using our platform to
              organize their works.
            </p>
            <button className="bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold py-4 px-10 rounded-full text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
              Discover Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
