import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getMyReports } from "../services/appointmentService";

function MyReports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await getMyReports();
      setData(res.data || []);
    } catch {
      alert("Error fetching reports");
    }
  };

  const formatDate = (value) => {
    if (!value) return "-";
    return new Date(value).toLocaleDateString();
  };

  return (
    <Layout>
      <h3 className="text-success mb-4">My Reports</h3>

      <div className="card p-3 shadow-sm rounded-4">
        {data.length === 0 ? (
          <p className="text-muted mb-0">No reports found.</p>
        ) : (
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Doctor</th>
                <th>Diagnosis</th>
                <th>Test Recommended</th>
                <th>Remarks</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{formatDate(item.appointment?.appointmentDate || item.createdAt)}</td>
                  <td>{item.appointment?.timeSlot || "-"}</td>
                  <td>{item.doctor?.name || "-"}</td>
                  <td>{item.diagnosis || "-"}</td>
                  <td>{item.testRecommended || "-"}</td>
                  <td>{item.remarks || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}

export default MyReports;
