import React, { useState, useEffect, useContext } from "react";
import { Menu, X, Cross, Church } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AuthContext } from "@/context/AuthProvider";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-slate-200 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0 cursor-pointer">
            <div className="h-10 w-10 bg-blue-900 rounded-lg flex items-center justify-center shadow-lg">
              <Church className="text-amber-400 h-6 w-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 hidden sm:block">
              CWM
            </span>
          </div>

          <div className="hidden md:flex space-x-1 items-center bg-white/50 backdrop-blur-sm px-2 py-1.5 rounded-full border border-slate-200/50 shadow-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-blue-900 hover:bg-white transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            {!isAuthenticated ? (
              <Link to="/login">
                <Button className="bg-blue-900 hover:bg-blue-800 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all duration-300">
                  Login
                </Button>
              </Link>
            ) : (
              <Link to={user?.role === "ADMIN" ? "/admin/overview" : "/member"}>
                <Button className="bg-blue-900 hover:bg-blue-800 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all duration-300">
                  Dashboard
                </Button>
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-blue-900 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col px-4 border-t border-slate-100">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-3 text-base font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          {!isAuthenticated ? (
            <Link
              to="/login"
              className="px-4 py-3 text-base font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </Link>
          ) : (
            <Link
              to={user?.role === "ADMIN" ? "/admin/overview" : "/member"}
              className="px-4 py-3 text-base font-medium text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
