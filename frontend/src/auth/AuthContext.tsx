import React, { createContext, useContext, useState, useCallback } from "react";

export type UserRole = "customer" | "staff" | "technician" | "support" | "admin";

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
  customerCode?: string;   // For customers
  employeeId?: string;     // For staff
  email?: string;
  phone?: string;
  address?: string;
  avatar?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

// ── Mock user database ──────────────────────────────────────
const MOCK_USERS: Record<string, { password: string; user: AuthUser }> = {
  // Customers
  "kh001": {
    password: "123456",
    user: { id: "C001", name: "Nguyễn Văn An", role: "customer", customerCode: "KH001234", email: "an.nguyen@email.com", phone: "0909123456" }
  },
  "kh002": {
    password: "123456",
    user: { id: "C002", name: "Trần Thị Bình", role: "customer", customerCode: "KH005678", email: "binh.tran@email.com", phone: "0912345678" }
  },
  // Staff
  "nv001": {
    password: "123456",
    user: { id: "S001", name: "Lê Văn Cường", role: "staff", employeeId: "NV001234", email: "cuong.le@bsw.vn", phone: "0933111222" }
  },
  "nv002": {
    password: "123456",
    user: { id: "S002", name: "Phạm Thị Dung", role: "staff", employeeId: "NV005678", email: "dung.pham@bsw.vn", phone: "0944222333" }
  },
  // Admin
  "admin": {
    password: "admin",
    user: { id: "A001", name: "Quản trị viên", role: "admin", employeeId: "AD0001", email: "admin@bsw.vn", phone: "02743820000" }
  },
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: async () => ({ success: false }),
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem("bsw_user");
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const login = useCallback(async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 900));
    const entry = MOCK_USERS[username.toLowerCase().trim()];
    if (!entry) return { success: false, error: "Không tìm thấy tài khoản." };
    if (entry.password !== password) return { success: false, error: "Mật khẩu không đúng." };
    setUser(entry.user);
    localStorage.setItem("bsw_user", JSON.stringify(entry.user));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("bsw_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
