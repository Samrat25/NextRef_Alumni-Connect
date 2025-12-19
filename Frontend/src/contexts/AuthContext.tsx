import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  studentAuthAPI, 
  alumniAuthAPI, 
  authHelpers,
  StudentSignupData,
  AlumniSignupData,
  LoginData 
} from '@/lib/api';

type UserType = 'student' | 'alumni' | null;

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  accountType: string;
  college?: {
    name: string;
    matchingName: string;
  };
  image?: string;
  [key: string]: any;
}

interface AuthContextType {
  user: User | null;
  userType: UserType;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Student auth
  studentSignup: (data: StudentSignupData) => Promise<void>;
  studentLogin: (data: LoginData) => Promise<void>;
  
  // Alumni auth
  alumniSignup: (data: AlumniSignupData) => Promise<void>;
  alumniLogin: (data: LoginData) => Promise<void>;
  
  // Common
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<UserType>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = authHelpers.getUser();
    const token = authHelpers.getToken();
    
    if (storedUser && token) {
      setUser(storedUser);
      setUserType(storedUser.accountType?.toLowerCase() as UserType);
    }
    setIsLoading(false);
  }, []);

  const handleAuthSuccess = (response: any, type: UserType) => {
    if (response.token) {
      authHelpers.setToken(response.token);
    }
    if (response.user) {
      authHelpers.setUser(response.user);
      setUser(response.user);
      setUserType(type);
    }
  };

  // Student signup
  const studentSignup = useCallback(async (data: StudentSignupData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await studentAuthAPI.signup(data);
      handleAuthSuccess(response, 'student');
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Student login
  const studentLogin = useCallback(async (data: LoginData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await studentAuthAPI.login(data);
      handleAuthSuccess(response, 'student');
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Alumni signup
  const alumniSignup = useCallback(async (data: AlumniSignupData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await alumniAuthAPI.signup(data);
      handleAuthSuccess(response, 'alumni');
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Alumni login
  const alumniLogin = useCallback(async (data: LoginData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await alumniAuthAPI.login(data);
      handleAuthSuccess(response, 'alumni');
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Logout
  const logout = useCallback(() => {
    authHelpers.logout();
    setUser(null);
    setUserType(null);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        userType,
        isAuthenticated: !!user,
        isLoading,
        error,
        studentSignup,
        studentLogin,
        alumniSignup,
        alumniLogin,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
