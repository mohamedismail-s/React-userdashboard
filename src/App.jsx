// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import UserDashboard from "./pages/UserDashboard";
export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen">
        <Sidebar />
        <Routes>
          <Route path="/" element={<UserDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}
