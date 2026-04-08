import { createContext, useState, useEffect } from "react";
import api from "@/api/axiosConfig";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    api
      .get("/auth/validate")
      .then((res) => {
        
        const { username,role,loggedIn} = res.data;

        if (loggedIn) {
          localStorage.setItem("loggedIn",loggedIn);
          localStorage.setItem("user",JSON.stringify({username,role}));
          setIsAuthenticated(true);
          setUser({ username, role });
        }
      })
      .catch((error) => {
        if (error.response?.status === 401 || error.response?.status === 400) {
        setIsAuthenticated(false);
      } else {
        console.error("Unexpected error:", error);
      }
        localStorage.clear();
      });
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, user, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
