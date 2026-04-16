import { useState } from "react";
import {
  MdCalendarMonth,
  MdAssignment,
  MdCheckCircle,
  MdHourglassEmpty,
  MdDashboard,
  MdPendingActions,
  MdBarChart,
  MdListAlt,
  MdAccountBalance,
} from "react-icons/md";
import "../styles/dashboard.css";


/* ================= HEADER COMPONENT ================= */
function Header({ activePage, setActivePage }) {
  return (
    <div className="header box">
      <div className="app-logo">
        <img src="/logo.svg" alt="Government Logo" />
        <div>
          <h2>E-Services Portal</h2>
          <span className="subtitle">Government of Tamil Nadu</span>
        </div>
      </div>

      <div className="page-tabs">
        <button
          className={activePage === "dashboard" ? "active" : ""}
          onClick={() => setActivePage("dashboard")}
        >
          Dashboard
        </button>
        <button
          className={activePage === "programs" ? "active" : ""}
          onClick={() => setActivePage("programs")}
        >
          Applicatons
        </button>
         <button
          className={activePage === "pending" ? "active" : ""}
          onClick={() => setActivePage("pending")}
        >
          Pending
        </button>
        <button
          className={activePage === "reports" ? "active" : ""}
          onClick={() => setActivePage("reports")}
        >
          Reports
        </button>
        <button
          className={activePage === "agencies" ? "active" : ""}
          onClick={() => setActivePage("agencies")}
        >
          Agencies
        </button>
      </div>
    </div>
  );
}

/* MAIN COMPONENT*/
export default function UserDashboard() {
  const user = {
    name: "Mohamed Ismail",
    role: "Farmer",
    joinedDays: 120,
  };

  const [activePage, setActivePage] = useState("dashboard");

  const stats = [
    { title: "Active Days", value: user.joinedDays, icon: MdCalendarMonth },
    { title: "Total Requests", value: 5, icon: MdAssignment },
    { title: "Approved", value: 3, icon: MdCheckCircle },
    { title: "Pending", value: 2, icon: MdHourglassEmpty },
  ];

  const activities = [
    { id: 1, name: "Subsidy Request", status: "Approved", days: 12 },
    { id: 2, name: "Training Program", status: "Pending", days: 3 },
    { id: 3, name: "Crop Insurance", status: "Approved", days: 20 },
    { id: 4, name: "Soil Testing", status: "Pending", days: 6 },
  ];

  const reportData = [
    { label: "Approved", value: 3, color: "#0f2a1f" },
    { label: "Pending", value: 2, color: "#f59e0b" },
  ];
/* sidebar*/
  return (
    <div className="layout flex min-h-screen">
      <aside className="sidebar">
        <h2 className="sidebar-logo">E-Services Portal</h2>
        <span className="gov-subtitle">Govt. of Tamil Nadu</span>
        {/*buttons starts*/}
        <button
          className={activePage === "dashboard" ? "active" : ""}
          onClick={() => setActivePage("dashboard")}
        >
          <MdDashboard /> Citizen Dashboard
        </button>

        <button
          className={activePage === "programs" ? "active" : ""}
          onClick={() => setActivePage("programs")}
        >
          <MdListAlt /> My Applications
        </button>

        <button
          className={activePage === "pending" ? "active" : ""}
          onClick={() => setActivePage("pending")}
        >
          <MdPendingActions />Pending Applications
        </button>

        <button
          className={activePage === "reports" ? "active" : ""}
          onClick={() => setActivePage("reports")}
        >
          <MdBarChart /> Status Report
        </button>

        <button
          className={activePage === "agencies" ? "active" : ""}
          onClick={() => setActivePage("agencies")}
        >
          <MdAccountBalance /> Government Agencies
        </button>
      </aside>

      {/*MAIN*/}
      <main className="main">
        <Header activePage={activePage} setActivePage={setActivePage} />
        {/* DASHBOARD */}
        {activePage === "dashboard" && (
          <>
            <div className="welcome box">
              <h2>Welcome, {user.name} 👋</h2>
              <p>Here’s your activity overview</p>
            </div>

            <div className="cards-grid">
              {stats.map((s, i) => (
                <div key={i} className="stat-card box">
                  <div>
                    <h4>{s.title}</h4>
                    <h2>{s.value}</h2>
                  </div>
                  <s.icon className="stat-icon" />
                </div>
              ))}
            </div>
          </>
        )}
        {/*  programs tables*/}
        {activePage === "programs" && <ProgramsTable activities={activities} />}
        {activePage === "pending" && (
          <ProgramsTable activities={activities.filter(a => a.status === "Pending")} />
        )}
        {activePage === "reports" && <ReportsSection reportData={reportData} />}
        {activePage === "agencies" && <GovernmentAgencies />}
      </main>
    </div>
  );
}

function ProgramsTable({ activities }) {
  return (
    <div className="box table-box">
      <h3>My Programs</h3>
      <table>
        <thead>
          <tr>
            <th>Program</th>
            <th>Status</th>
            <th>Days</th>
          </tr>
        </thead>
        <tbody>
          {activities.map(a => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>
                <span className={`badge ${a.status.toLowerCase()}`}>{a.status}</span>
              </td>
              <td>{a.days} days</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReportsSection({ reportData }) {
  return (
    <div className="box">
      <h3>Activity Reports</h3>
      {reportData.map((item, i) => (
        <div key={i} className="chart-row">
          <span className="chart-label">{item.label}</span>
          <div className="chart-bar-wrapper">
            <div className="chart-bar"
              style={{ width: `${item.value * 30}%`, background: item.color }}
            >
              {item.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function GovernmentAgencies() {
  return (
    <div className="box">
      <h3>Government Agencies</h3>
      <p>Department-wise collaboration details</p>

      <form className="form-grid">
        <div className="form-group">
          <label>Department Name</label>
          <input type="text" placeholder="Department of Agriculture" />
        </div>

        <div className="form-group">
          <label>Contact Person</label>
          <input type="text" placeholder="Officer Name" />
        </div>

        <div className="form-group full">
          <label>Projects / Schemes Offered</label>
          <textarea rows="3" />
        </div>

        <div className="form-group">
          <label>Collaboration Type</label>
          <select>
            <option>Select</option>
            <option>Funding</option>
            <option>Training</option>
            <option>Infrastructure</option>
            <option>Policy Support</option>
            <option>PPP</option>
          </select>
        </div>

        <div className="form-group full">
          <button className="btn-primary">Save Agency</button>
        </div>
      </form>
    </div>
  );
}
