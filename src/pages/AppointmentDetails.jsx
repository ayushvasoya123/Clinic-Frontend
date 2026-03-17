import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { getAppointmentById } from "../services/appointmentService";

function AppointmentDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getAppointmentById(id);
    setData(res.data);
  };

  if (!data) return <div>Loading...</div>;

  return (
    <Layout>

      <h3 className="text-success mb-3">Appointment details</h3>

      <button
        className="btn btn-light mb-3"
        onClick={() => navigate("/appointments")}
      >
        ← Back to appointments
      </button>

      <div className="card p-4 mb-3 shadow-sm rounded-4">

        <h5>Appointment</h5>

        <p>
          <strong>Date:</strong> {data.date} | 
          <strong> Time:</strong> {data.timeSlot}
        </p>

        <p>
          <strong>Token:</strong> {data.tokenNumber} | 
          <strong> Status:</strong>
          <span className="badge bg-warning text-dark ms-2">
            {data.status}
          </span>
        </p>

      </div>

      <div className="card p-4 mb-3 shadow-sm rounded-4">

        <h5>Medicines (Prescription)</h5>

        {data.prescription ? (
          <ul>
            {data.prescription.medicines.map((m, i) => (
              <li key={i}>
                {m.name} - {m.dosage} - {m.duration}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">
            No prescription added for this appointment yet.
          </p>
        )}

      </div>

    <div className="card p-4 shadow-sm rounded-4">

  <h5>Medical Report</h5>

  {data.report ? (
    <div>
      <p><strong>Diagnosis:</strong> {data.report.diagnosis}</p>
      <p><strong>Tests:</strong> {data.report.testRecommended}</p>
      <p><strong>Remarks:</strong> {data.report.remarks}</p>
    </div>
  ) : (
    <p className="text-muted">
      No report added for this appointment yet.
    </p>
  )}

</div>

    </Layout>
  );
}

export default AppointmentDetails;