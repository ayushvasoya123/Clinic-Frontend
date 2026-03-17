import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getMyPrescriptions } from "../services/appointmentService";

function MyPrescriptions() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await getMyPrescriptions();
      setData(res.data || []);
    } catch {
      alert("Error fetching prescriptions");
    }
  };

  const formatDate = (value) => {
    if (!value) return "-";
    return new Date(value).toLocaleDateString();
  };

  return (
    <Layout>
      <h3 className="text-success mb-4">My Prescriptions</h3>

      <div className="card p-3 shadow-sm rounded-4">
        {data.length === 0 ? (
          <p className="text-muted mb-0">No prescriptions found.</p>
        ) : (
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Doctor</th>
                <th>Medicines</th>
                <th>Notes</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{formatDate(item.appointment?.appointmentDate || item.createdAt)}</td>
                  <td>{item.appointment?.timeSlot || "-"}</td>
                  <td>{item.doctor?.name || "-"}</td>
                  <td>
                    {item.medicines?.length ? (
                      <ul className="mb-0 ps-3">
                        {item.medicines.map((m, i) => (
                          <li key={`${item.id}-${i}`}>
                            {m.name} - {m.dosage} - {m.duration}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>{item.notes || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}

export default MyPrescriptions;
