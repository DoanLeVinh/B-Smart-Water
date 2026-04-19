import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import PortalLayout from "./layouts/PortalLayout";

// ── Public Pages ──────────────────────────────────────────────
import LandingPage from "./pages/public/LandingPage";
import LoginPage   from "./pages/public/LoginPage";

// ── Customer Pages ────────────────────────────────────────────
import CustomerHome  from "./pages/customer/CustomerHome";
import BillsPage     from "./pages/customer/BillsPage";
import MeterPage     from "./pages/customer/MeterPage";
import SupportPage   from "./pages/customer/SupportPage";
import ServicesCustomerPage from "./pages/customer/ServicesCustomerPage";
import ProfilePage   from "./pages/customer/ProfilePage";

// ── Staff Pages ───────────────────────────────────────────────
import StaffDashboard    from "./pages/staff/StaffDashboard";
import MeterReadingPage  from "./pages/staff/MeterReadingPage";
import SyncPage          from "./pages/staff/SyncPage";

// ── Admin Pages ───────────────────────────────────────────────
import AdminDashboard  from "./pages/admin/AdminDashboard";
import CustomersPage   from "./pages/admin/CustomersPage";
import PricingPage     from "./pages/admin/PricingPage";
import BillingAdminPage from "./pages/admin/BillingAdminPage";
import StaffManagePage  from "./pages/admin/StaffManagePage";
import TicketsAdminPage from "./pages/admin/TicketsAdminPage";
import ReportsPage      from "./pages/admin/ReportsPage";
import SystemPage       from "./pages/admin/SystemPage";
import ContentPage      from "./pages/admin/ContentPage";

// ── Redirect by role ──────────────────────────────────────────
import { useAuth } from "./auth/AuthContext";
function RoleRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "customer")   return <Navigate to="/portal" replace />;
  if (user.role === "staff")      return <Navigate to="/staff"  replace />;
  if (user.role === "admin")      return <Navigate to="/admin"  replace />;
  return <Navigate to="/login" replace />;
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* ── Public ── */}
            <Route path="/"      element={<LandingPage />} />
            <Route path="/login" element={<LoginPage   />} />
            <Route path="/redirect" element={<RoleRedirect />} />

            {/* ── Customer Portal ── */}
            <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
              <Route element={<PortalLayout />}>
                <Route path="/portal"          element={<CustomerHome />}         />
                <Route path="/portal/bills"    element={<BillsPage    />}         />
                <Route path="/portal/meter"    element={<MeterPage    />}         />
                <Route path="/portal/support"  element={<SupportPage  />}         />
                <Route path="/portal/services" element={<ServicesCustomerPage />} />
                <Route path="/portal/profile"  element={<ProfilePage  />}         />
              </Route>
            </Route>

            {/* ── Staff Portal ── */}
            <Route element={<ProtectedRoute allowedRoles={["staff"]} />}>
              <Route element={<PortalLayout />}>
                <Route path="/staff"         element={<StaffDashboard   />} />
                <Route path="/staff/meter"   element={<MeterReadingPage />} />
                <Route path="/staff/sync"    element={<SyncPage         />} />
                <Route path="/staff/history" element={<StaffDashboard   />} />
                <Route path="/staff/profile" element={<ProfilePage      />} />
              </Route>
            </Route>

            {/* ── Admin Portal ── */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route element={<PortalLayout />}>
                <Route path="/admin"            element={<AdminDashboard   />} />
                <Route path="/admin/customers"  element={<CustomersPage    />} />
                <Route path="/admin/billing"    element={<BillingAdminPage />} />
                <Route path="/admin/pricing"    element={<PricingPage      />} />
                <Route path="/admin/tickets"    element={<TicketsAdminPage />} />
                <Route path="/admin/staff"      element={<StaffManagePage  />} />
                <Route path="/admin/reports"    element={<ReportsPage      />} />
                <Route path="/admin/system"     element={<SystemPage       />} />
                <Route path="/admin/content"    element={<ContentPage      />} />
                <Route path="/admin/meters"     element={<CustomersPage    />} />
                <Route path="/admin/audit"      element={<ReportsPage      />} />
              </Route>
            </Route>

            {/* Catch-all ── */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
