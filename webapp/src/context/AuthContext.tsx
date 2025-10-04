import { createContext, useContext, useEffect, useState } from "react";
import { useAccount, useSignMessage } from "wagmi";
import { useQueryClient } from "@tanstack/react-query";
import { authApi } from "../services/api";
import type { User } from "../services/api";
import type { ReactNode } from "react";

interface AuthContextType {
  user: User | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  isConnected: boolean;
  address: string | undefined;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

// Safe wrapper that only uses Wagmi hooks when QueryClient is ready
function AuthProviderInner({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  
  // Only proceed if QueryClient is available
  if (!queryClient) {
    console.warn('QueryClient not ready, rendering children without auth context');
    return <>{children}</>;
  }

  const { address, isConnected } = useAccount();
  const { signMessageAsync } = useSignMessage();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // Start with loading true

  // 🔐 Step 1: Try auto-load user if session exists
  useEffect(() => {
    const loadUser = async () => {
      try {
        if (isConnected) {
          console.log('Attempting to load user profile...');
          const profile = await authApi.getProfile();
          if (profile?.walletAddress) {
            setUser(profile);
            console.log('User profile loaded:', profile);
          } else {
            setUser(null);
            console.log('No user profile found');
          }
        } else {
          setUser(null);
          console.log('Wallet not connected, clearing user');
        }
      } catch (e) {
        console.warn("No active session:", e);
        setUser(null);
      } finally {
        setLoading(false);
        console.log('Loading complete');
      }
    };
  loadUser();
}, [isConnected]);

  // 🔑 Step 2: Login handler using signature
  const login = async () => {
    if (!address) return;
    setLoading(true);
    try {
      const { message } = await authApi.requestMessage(address);
      const signature = await signMessageAsync({ message });
      const data = await authApi.verifySignature(address, message, signature);
      if (data.success) {
        setUser(data.user);
        console.log('Login successful, user set:', data.user);
        // Don't redirect here, let the pages handle it
      }
    } catch (err) {
      console.error("Login failed", err);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isConnected, address, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Main AuthProvider that handles timing issues
export const AuthProvider = ({ children }: AuthProviderProps) => {
  try {
    return <AuthProviderInner>{children}</AuthProviderInner>;
  } catch (error) {
    console.error('Error in AuthProvider:', error);
    // Fallback: render children without auth context
    return <>{children}</>;
  }
};;

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
