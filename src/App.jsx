import React from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import DashboardLayout from "./pages/admin/DashboardLayout"
import Overview from "./pages/admin/Overview"
import Members from "./pages/admin/Members"
import Events from "./pages/admin/Events"
import Subscription from "./pages/admin/Subscription"
import Accounts from "./pages/admin/Accounts"
import CashLedger from "./pages/admin/CashLedger"
import ProtectedRoute from "./components/ProtectedRoute"
import { Toaster } from "sonner"

// Placeholder components for the admin sections
const Placeholder = ({ title }) => (
  <div className="flex h-full min-h-[50vh] items-center justify-center rounded-xl border border-dashed bg-background shadow-sm">
    <div className="flex flex-col items-center gap-2 text-center">
      <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
      <p className="text-sm text-muted-foreground">
        This section is under construction.
      </p>
    </div>
  </div>
)

function App() {
  return (
    <>
    <Toaster position="bottom-right" richColors />
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route element={<DashboardLayout />}>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="subscription" element={<Subscription />} />
            <Route path="accounts" element={<Accounts />} />
            <Route path="members" element={<Members />} />
            <Route path="cash-ledger" element={<CashLedger />} />
            <Route path="events" element={<Events />} />
          </Route>
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App

