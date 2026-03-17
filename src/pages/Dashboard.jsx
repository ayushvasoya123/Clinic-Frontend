import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Dashboard() {

  const { user } = useAuth();

  return (
    <Layout>

      <h3 className="text-success fw-bold mb-4 text-capitalize">
        {user?.role} Dashboard
      </h3>

      {/* ADMIN DASHBOARD */}
      {user?.role === "admin" && (
        <div className="card shadow-sm border-0 rounded-4 p-4">
          <h5 className="fw-semibold">My Clinic</h5>

          <p className="mb-2">
            <strong>{user?.clinicName}</strong>
          </p>

          <p className="text-muted">
            Manage users and clinic data
          </p>

          <Link to="/users" className="btn btn-success">
            Manage Users
          </Link>
        </div>
      )}

      {/* PATIENT DASHBOARD */}
      {user?.role === "patient" && (
        <div className="card shadow-sm border-0 rounded-4 p-4">

          <h5 className="fw-semibold">Welcome</h5>

          <p className="text-muted">
            Use the menu to book an appointment, view your appointments, prescriptions, or medical reports.
          </p>

          <div className="d-flex gap-2 flex-wrap">

            <Link to="/book" className="btn btn-success">
              Book Appointment
            </Link>

            <Link to="/appointments" className="btn btn-light border">
              My Appointments
            </Link>

            <Link to="/prescriptions" className="btn btn-light border">
              My Prescriptions
            </Link>

            <Link to="/reports" className="btn btn-light border">
              My Reports
            </Link>

          </div>

        </div>
      )}

      {/* DOCTOR DASHBOARD */}
      {user?.role === "doctor" && (
        <div className="card shadow-sm border-0 rounded-4 p-4">

          <h5 className="fw-semibold">Doctor Panel</h5>

          <p className="text-muted">
            Manage today’s queue and add prescriptions/reports
          </p>

          <div className="d-flex gap-2 flex-wrap">

            <Link to="/doctor-queue" className="btn btn-success">
              Today's Queue
            </Link>

            <Link to="/doctor-queue" className="btn btn-light border">
              Add Prescription
            </Link>

            <Link to="/doctor-queue" className="btn btn-light border">
              Add Report
            </Link>

          </div>

        </div>
      )}

      {/* RECEPTIONIST DASHBOARD */}
      {user?.role === "receptionist" && (
        <div className="card shadow-sm border-0 rounded-4 p-4">

          <h5 className="fw-semibold">Receptionist Panel</h5>

          <p className="text-muted">
            Manage daily queue and patient flow
          </p>

          <div className="d-flex gap-2 flex-wrap">

            <Link to="/queue" className="btn btn-success">
              Manage Queue
            </Link>

            <Link to="/display" className="btn btn-light border">
              TV Display
            </Link>

          </div>

        </div>
      )}

    </Layout>
  );
}

export default Dashboard;
