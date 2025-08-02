// src/App.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import ConnectBroker from "./components/ConnectBroker";
import MainLayout from "./components/MainLayout";
import Dashboard from "./pages/Dashboard";
import Watchlist from "./pages/Watchlist";
import Settings from "./pages/Settings";
import SampleDashboard from "./pages/SampleDashboard";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<CreateAccount />} />
      <Route path="/connect-broker" element={<ConnectBroker />} />

      <Route path="/app" element={<MainLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="watchlist" element={<Watchlist />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/sample-dashboard" element={<SampleDashboard />} />
    </Routes>
  );
}

export default App;
