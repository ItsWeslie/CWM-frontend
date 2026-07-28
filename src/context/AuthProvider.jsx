import { createContext, useState, useEffect } from "react";
import api from "@/api/axiosConfig";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Pre-populate state from localStorage for faster initial render
    const storedLoggedIn = localStorage.getItem("loggedIn");
    const storedUser = localStorage.getItem("user");
    
    if (storedLoggedIn === "true" && storedUser) {
      try {
        setIsAuthenticated(true);
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Error parsing stored user:", e);
      }
    }

    api
      .get("/auth/validate")
      .then((res) => {
        
        const { username,role,loggedIn} = res.data;

        if (loggedIn) {
          localStorage.setItem("loggedIn", true);
          localStorage.setItem("user",JSON.stringify({username,role}));
          setIsAuthenticated(true);
          setUser({ username, role });
        }
      })
      .catch((error) => {
        if (error.response?.status === 401 || error.response?.status === 400) {
          setIsAuthenticated(false);
          setUser(null);
        } else {
          console.error("Unexpected error:", error);
          setIsAuthenticated(false);
          setUser(null);
        }
        localStorage.clear();
      })
      .finally(() => {
        setTimeout(() => {
          setIsLoading(false);
        }, 2000);
      });
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, user, setUser, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}
