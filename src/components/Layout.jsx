import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const linksByRole = {
    admin: [
      { to: "/dashboard", label: "My Clinic" },
      { to: "/users", label: "Users" },
    ],
    patient: [
      { to: "/dashboard", label: "Dashboard" },
      { to: "/book", label: "Book Appointment" },
      { to: "/appointments", label: "My Appointments" },
      { to: "/prescriptions", label: "My Prescriptions" },
      { to: "/reports", label: "My Reports" },
    ],
    doctor: [
      { to: "/doctor-queue", label: "Today's Queue" },
      { to: "/add-prescription", label: "Add Prescription" },
      { to: "/add-report", label: "Add Report" },
    ],
    receptionist: [
      { to: "/queue", label: "Queue (manage)" },
      { to: "/display", label: "TV display" },
    ],
  };

  const roleLinks = user?.role ? linksByRole[user.role] || [] : [];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
        <div className="container-fluid px-3 px-md-4">
          <NavLink to="/dashboard" className="navbar-brand fw-bold">
            Clinic Queue
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="mainNavbar"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`} id="mainNavbar">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {roleLinks.map((link) => (
                <li className="nav-item" key={link.to + link.label}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `nav-link px-2 rounded ${
                        isActive
                          ? "bg-light text-success fw-semibold"
                          : "text-white"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="d-flex flex-wrap align-items-center gap-2 ms-lg-3 mt-3 mt-lg-0">
              {user?.clinicName && (
                <span className="badge bg-light text-dark">{user.clinicName}</span>
              )}
              {user?.role && (
                <span className="badge bg-secondary text-capitalize">{user.role}</span>
              )}
              <button className="btn btn-light btn-sm fw-semibold" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mt-4">{children}</div>
    </div>
  );
}

export default Layout;
