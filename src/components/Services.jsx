import React from 'react';
import { Calendar, Users, HeartHandshake, Database, LineChart, MessageSquare } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "Event Management",
      description: "Schedule liturgies, study groups, and community events with ease.",
      icon: <Calendar className="h-6 w-6 text-indigo-500" />
    },
    {
      title: "Member CRM",
      description: "Keep track of families, sacraments, and spiritual milestones.",
      icon: <Users className="h-6 w-6 text-blue-500" />
    },
    {
      title: "Donation Tracking",
      description: "Secure, transparent tools for managing tithes and capital campaigns.",
      icon: <HeartHandshake className="h-6 w-6 text-rose-500" />
    },
    {
      title: "Document Archive",
      description: "Digitize and safely store important records and certificates.",
      icon: <Database className="h-6 w-6 text-emerald-500" />
    },
    {
      title: "Financial Analytics",
      description: "Generate beautiful reports to keep the parish council informed.",
      icon: <LineChart className="h-6 w-6 text-amber-500" />
    },
    {
      title: "Bulk Communications",
      description: "Send newsletters via email and text to your entire congregation.",
      icon: <MessageSquare className="h-6 w-6 text-violet-500" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Services</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need in one place
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            Our comprehensive toolkit is designed to handle the complexities of workflow management, letting you focus on otherthings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-blue-50 group-hover:scale-110 transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-900 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
