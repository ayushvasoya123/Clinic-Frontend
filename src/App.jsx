import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import AppointmentDetails from "./pages/AppointmentDetails";
import MyPrescriptions from "./pages/MyPrescriptions";
import MyReports from "./pages/MyReports";
import ProtectedRoute from "./components/ProtectedRoute";
import Queue from "./pages/Queue";  
import TvDisplay from "./pages/TvDisplay";
import DoctorQueue from "./pages/DoctorQueue";
import AddPrescription from "./pages/AddPrescription";
import AddReport from "./pages/AddReport";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Users />
          </ProtectedRoute>
        }
      />
       <Route
        path="/doctor-queue"
        element={
          <ProtectedRoute allowedRoles={["doctor"]}>
            <DoctorQueue />
          </ProtectedRoute>
        }
      />

      <Route
  path="/add-prescription"
  element={
    <ProtectedRoute allowedRoles={["doctor"]}>
      <Navigate to="/doctor-queue" />
    </ProtectedRoute>
  }
/>

      <Route
  path="/add-report"
  element={
    <ProtectedRoute allowedRoles={["doctor"]}>
      <Navigate to="/doctor-queue" />
    </ProtectedRoute>
  }
/>

      <Route
  path="/add-prescription/:id"
  element={
    <ProtectedRoute allowedRoles={["doctor"]}>
      <AddPrescription />
    </ProtectedRoute>
  }
/>

<Route
  path="/add-report/:id"
  element={
    <ProtectedRoute allowedRoles={["doctor"]}>
      <AddReport />
    </ProtectedRoute>
  }
/>

      <Route
        path="/book"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <BookAppointment />
          </ProtectedRoute>
        }
      />
      <Route
  path="/display"
  element={
    <ProtectedRoute allowedRoles={["receptionist"]}>
      <TvDisplay />
    </ProtectedRoute>
  }
/>
      <Route
        path="/appointments"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <MyAppointments />
          </ProtectedRoute>
        }
      />
      <Route
        path="/prescriptions"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <MyPrescriptions />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reports"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <MyReports />
          </ProtectedRoute>
        }
      />

      <Route
  path="/queue"
  element={
    <ProtectedRoute allowedRoles={["receptionist"]}>
      <Queue />
    </ProtectedRoute>
  }
/>

      <Route
        path="/appointments/:id"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <AppointmentDetails />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  );
}

export default App;
