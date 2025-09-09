import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'hr' | 'manager' | 'employee';
  department: string;
  designation: string;
  avatar?: string;
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithSSO: (provider: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  hasPermission: (permission: string) => boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const mockUsers: User[] = [
{
  id: '1',
  name: 'John Admin',
  email: 'admin@company.com',
  role: 'admin',
  department: 'IT',
  designation: 'System Administrator',
  permissions: ['*'] // Admin has all permissions
},
{
  id: '2',
  name: 'Sarah HR',
  email: 'hr@company.com',
  role: 'hr',
  department: 'Human Resources',
  designation: 'HR Manager',
  permissions: ['employees.read', 'employees.write', 'leave.approve', 'payroll.read', 'reports.generate']
},
{
  id: '3',
  name: 'Mike Manager',
  email: 'manager@company.com',
  role: 'manager',
  department: 'Engineering',
  designation: 'Team Lead',
  permissions: ['employees.read', 'leave.approve', 'attendance.view', 'reports.view', 'dashboard.view', 'organization.view', 'leave.view', 'timesheet.view', 'assets.view', 'expenses.view', 'documents.view', 'onboarding.view', 'notifications.view']
},
{
  id: '4',
  name: 'Alice Employee',
  email: 'employee@company.com',
  role: 'employee',
  department: 'Engineering',
  designation: 'Software Developer',
  permissions: ['profile.read', 'profile.write', 'leave.apply', 'attendance.mark', 'expenses.submit', 'dashboard.view', 'leave.view', 'attendance.view', 'payroll.read', 'timesheet.view', 'documents.view', 'notifications.view']
}];


export const AuthProvider: React.FC<{children: React.ReactNode;}> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth token
    const storedUser = localStorage.getItem('hrms_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const foundUser = mockUsers.find((u) => u.email === email);
    if (foundUser && password === 'password123') {
      setUser(foundUser);
      localStorage.setItem('hrms_user', JSON.stringify(foundUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const loginWithSSO = async (provider: string): Promise<boolean> => {
    setIsLoading(true);

    // Simulate SSO authentication
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // For demo, just log in as admin
    const adminUser = mockUsers[0];
    setUser(adminUser);
    localStorage.setItem('hrms_user', JSON.stringify(adminUser));
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hrms_user');
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    if (user.permissions.includes('*')) return true;
    return user.permissions.includes(permission);
  };

  const value = {
    user,
    login,
    loginWithSSO,
    logout,
    isAuthenticated: !!user,
    hasPermission,
    isLoading
  };

  return (
    <AuthContext.Provider value={value} data-id="1wbnso042" data-path="src/contexts/AuthContext.tsx">
      {children}
    </AuthContext.Provider>);

};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};