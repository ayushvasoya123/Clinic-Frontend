import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getMyAppointments } from "../services/appointmentService";
import { useNavigate } from "react-router-dom";

function MyAppointments() {

  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getMyAppointments();
    setData(res.data);
  };

  return (
    <Layout>

      <h3 className="text-success mb-4">My Appointments</h3>

      <div className="card p-3 shadow-sm rounded-4">

        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Token</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

        <tbody>
  {data.map((item) => (
    <tr key={item.id}>
      
      <td>
        {new Date(item.appointmentDate).toLocaleDateString()}
      </td>

      <td>{item.timeSlot}</td>

      <td>{item.queueEntry?.tokenNumber}</td>

      <td>
        <span className="badge bg-warning text-dark">
          {item.status}
        </span>
      </td>

      <td>
        <button
          className="btn btn-success btn-sm"
          onClick={() => navigate(`/appointments/${item.id}`)}
        >
          Medicines & report
        </button>
      </td>

    </tr>
  ))}
</tbody>

        </table>

      </div>

    </Layout>
  );
}

export default MyAppointments;