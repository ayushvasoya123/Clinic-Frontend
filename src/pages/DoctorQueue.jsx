import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getDoctorQueue } from "../services/doctorService";
import { useNavigate } from "react-router-dom";

function DoctorQueue() {

  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getDoctorQueue();
    setData(res.data);
  };

  return (
    <Layout>

      <h3 className="text-success mb-4">Today's Queue</h3>
      <p className="text-muted mb-3">
        Add medicine/report is enabled only when status is in progress or done.
      </p>

      <div className="card p-3 shadow-sm rounded-4">

        <table className="table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient</th>
              <th>Status</th>
              <th>Appointment ID</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => {
              const canAdd =
                item.status === "in_progress" ||
                item.status === "in-progress" ||
                item.status === "done";

              return (
                <tr key={item.id}>

                  <td>{item.tokenNumber}</td>

                  <td>{item.patientName || item.appointment?.patient?.name || "-"}</td>

                  <td>
                    <span className="badge bg-primary">
                      {item.status}
                    </span>
                  </td>

                  <td>{item.appointmentId}</td>

                  <td className="d-flex gap-2">

                    <button
                      className="btn btn-success btn-sm"
                      disabled={!canAdd}
                      onClick={() =>
                        navigate(`/add-prescription/${item.appointmentId}`)
                      }
                    >
                      Add medicine
                    </button>

                    <button
                      className="btn btn-secondary btn-sm"
                      disabled={!canAdd}
                      onClick={() =>
                        navigate(`/add-report/${item.appointmentId}`)
                      }
                    >
                      Add report
                    </button>

                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>

      </div>

    </Layout>
  );
}

export default DoctorQueue;
