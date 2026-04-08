import React from "react";
import { ArrowRight, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, Navigate } from "react-router-dom";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pb-20 pt-32 lg:pt-48 overflow-hidden min-h-screen flex text-center items-center"
    >
      {/* Background patterns and gradients */}
      <div className="absolute inset-0 z-0 bg-slate-50">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-200 h-150 bg-blue-100 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-150 h-125 bg-amber-100 rounded-full blur-[100px] opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/50 border border-amber-200 text-amber-800 text-sm font-medium mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-amber-500"></span>
            Hassle free work management
          </div>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 max-w-4.5xl pt-4 animate-fade-in-up"
            style={{ animationDelay: "100ms" }}
          >
            Managing Workflow through <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-900 to-blue-600">
              CWM
            </span>
          </h1>

          <p
            className="mt-4 text-xl text-slate-600 max-w-2xl mb-10 animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            A simple, powerful platform help you to manage members, handle
            subscriptions, track finances, and download reports — all in one
            place.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
            style={{ animationDelay: "300ms" }}
          >
            <Link to="/login">
              <Button
                size="lg"
                className="bg-blue-900 hover:bg-blue-800 text-white rounded-full px-8 h-12 text-lg shadow-xl shadow-blue-900/20 transition-all hover:-translate-y-1 group"
              >
                Login
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="#about">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 h-12 text-lg border-slate-300 text-slate-700 hover:bg-slate-100 transition-all hover:-translate-y-1"
              >
                View more details
              </Button>
            </a>
          </div>

          {/* Social Proof */}
          <div
            className="mt-20 pt-10 border-t border-slate-200 w-full animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <p className="text-sm font-medium text-slate-500 mb-6 uppercase tracking-wider">
              Built for people, trusted by many
            </p>
            <div className="flex justify-center gap-8 md:gap-16 grayscale opacity-60">
              <div className="flex items-center gap-2 font-bold text-xl text-slate-800">
                <Shield className="h-6 w-6" /> Safe
              </div>
              <div className="flex items-center gap-2 font-bold text-xl text-slate-800">
                <Globe className="h-6 w-6" /> Secure
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
