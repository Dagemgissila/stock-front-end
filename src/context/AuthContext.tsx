
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import api from "@/services/api";

interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "user";
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Load user ONCE on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem("user");
      }
    }

    setIsLoading(false);
  }, []);

  // Auto refresh ONLY when logged in
  useEffect(() => {
    if (!user) return;

    refreshAccessToken(); // refresh now

    const interval = setInterval(() => {
      refreshAccessToken();
    }, 10000); // every 10 minutes
    console.log("time out");
    return () => clearInterval(interval);
  }, []);


  const refreshAccessToken = async () => {
    try {
      await api.post("/auth/refreshToken");
      console.log("refresh token");
    }
    catch (error) {
      console.log(error);
      toast({
        variant: "destructive",
        title: "Rfresh failed",
        description: error.response?.message,
      });
    }
  }

  const login = async (phone_number: string, password: string) => {
    try {
      const response = await api.post("/auth/login", { phone_number, password });

      setUser(response.data.user);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      toast({
        title: "Logged in",
        description: "Welcome back!",
      });

      navigate("/admin/dashboard");
    } catch (error) {
      console.log(error);
      toast({
        variant: "destructive",
        title: "Login failed",
        description: error.response.data?.message,
      });
    }
  };


  const logout = async () => {
    const response = await api.post("/auth/logout");
    console.log(response);
    localStorage.removeItem("user");
    setUser(null);
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
