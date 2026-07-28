import React, { useContext, useRef, useState, useEffect } from "react";
import { Church, ShieldCheck, User, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AuthContext } from "@/context/AuthProvider";
import { Loader2 } from "lucide-react"; 
import api from "@/api/axiosConfig";

export default function Login() {
  const navigate = useNavigate();
  const usernameRef = useRef();
  const passwordRef = useRef();
  const [loading, setLoading] = useState(false);

  const { isAuthenticated, user, setIsAuthenticated, setUser } = useContext(AuthContext);

  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === "ADMIN") {
        navigate("/admin/overview");
      } else if (user?.role === "MEMBER") {
        navigate("/member");
      } else {   
        navigate("/");
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user_name = usernameRef.current.value.trim();
    const password = passwordRef.current.value.trim();

    if (!user_name || !password) {
      toast.error("Username and password are required");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        `/auth/login`,
        {
          "username": user_name,
          "password": password,
          "loginType":"jwt"
        },
      );

      const { username, role, message, loggedIn } = await response.data;

      localStorage.setItem("loggedIn", true);
      localStorage.setItem("user", JSON.stringify({ username, role }));

      setIsAuthenticated(loggedIn);
      setUser({ username, role });

      toast.success(message);

      usernameRef.current.value = "";
      passwordRef.current.value = "";

    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Invalid credentials");
      } else {
        toast.info("Server not reachable");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    {loading && (
        <div className="fixed inset-0 flex justify-center items-center z-50 backdrop-blur-sm bg-transparent">
          <Loader2 className="h-10 w-10 text-orange-400 animate-spin" />
        </div>
      )}
    <div className="min-h-screen bg-slate-50 flex font-sans selection:bg-blue-200">
      {/* Left section: Visual/Brand */}
      <div className="hidden lg:flex w-1/2 bg-blue-900 flex-col py-12 px-16 relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-200 h-150 bg-white rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-150 h-125 bg-amber-200 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 flex flex-col h-full justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 max-w-max hover:opacity-80 transition-opacity"
          >
            <div className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center border border-white/20 backdrop-blur-sm shadow-xl">
              <Church className="text-amber-400 h-6 w-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              CWM
            </span>
          </Link>

          <div>
            <h2 className="text-4xl text-white font-bold mb-6 max-w-lg leading-tight">
              Manage your works with clarity and confidence.
            </h2>
            <p className="text-blue-200 text-lg max-w-md">
              Securely access your dashboard to oversee tasks, manage events,
              and communicate with your community.
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm text-blue-300 border-t border-white/10 pt-6 max-w-sm">
            <ShieldCheck className="h-10 w-10 opacity-70" />
            <p>Enterprise-grade security trusted by people everywhere.</p>
          </div>
        </div>
      </div>

      {/* Right section: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative">
        {/* Mobile Header hidden on large screens */}
        <Link
          to="/"
          className="absolute top-8 left-8 flex items-center gap-2 lg:hidden"
        >
          <div className="h-8 w-8 bg-blue-900 rounded-md flex items-center justify-center">
            <Church className="text-amber-400 h-5 w-5" />
          </div>
          <span className="font-bold text-lg text-slate-900">CWM</span>
        </Link>

        <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 animate-fade-in-up">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-slate-500">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label
                  className="block text-sm font-medium text-slate-700 mb-1"
                  htmlFor="email"
                >
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    id="username"
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none bg-slate-50 hover:bg-slate-100 focus:bg-white text-slate-900 placeholder:text-slate-400"
                    placeholder="John Doe"
                    ref={usernameRef}
                    disabled={loading}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label
                    className="block text-sm font-medium text-slate-700"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  {/* <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                    Forgot Password?
                  </a> */}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    id="password"
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none bg-slate-50 hover:bg-slate-100 focus:bg-white text-slate-900 placeholder:text-slate-400"
                    placeholder="••••••••"
                    ref={passwordRef}
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white rounded-xl py-6 shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group">
              Sign In
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          {/* <div className="mt-8 text-center text-sm text-slate-500">
            Don't have an account? <a href="#" className="font-medium text-blue-600 hover:text-blue-800">Request access</a>
          </div> */}
        </div>
      </div>
    </div>
    </>
  );
}
