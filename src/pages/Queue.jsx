import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getQueue, updateQueueStatus } from "../services/queueService";

function Queue() {

  const [date, setDate] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setDate(today);
    fetchData(today);
  }, []);

  const fetchData = async (selectedDate) => {
    try {
      const res = await getQueue(selectedDate);
      setData(res.data);
    } catch {
      alert("Error fetching queue");
    }
  };

  const normalizeStatus = (value = "") => {
    return value.toLowerCase().replace("-", "_");
  };

  const canChangeStatus = (currentStatus, nextStatus) => {
    const current = normalizeStatus(currentStatus);
    const next = normalizeStatus(nextStatus);

    if (current === "waiting") {
      return next === "in_progress" || next === "skipped";
    }

    if (current === "in_progress") {
      return next === "done";
    }

    return false;
  };

  const handleStatus = async (item, status) => {
    if (!canChangeStatus(item.status, status)) {
      return;
    }

    try {
      await updateQueueStatus(item.id, status);
      fetchData(date);
    } catch (err) {
      alert(err.response?.data?.error || "Error updating status");
    }
  };

  return (
    <Layout>

      <h3 className="text-success mb-4">Queue (manage)</h3>

      <div className="card p-3 mb-3 shadow-sm rounded-4">
        <label>Date</label>
        <input
          type="date"
          className="form-control"
          value={date}
          required
          onChange={(e) => {
            setDate(e.target.value);
            fetchData(e.target.value);
          }}
        />
      </div>

      <div className="card p-3 shadow-sm rounded-4">

        <table className="table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id}>

                <td>{item.tokenNumber}</td>

              <td>{item.appointment?.patient?.name}</td>

                <td>{item.appointment?.timeSlot}</td>

                <td>
                  <span className="badge bg-warning text-dark">
                    {item.status}
                  </span>
                </td>

                <td className="d-flex gap-2">

                  <button
                    className="btn btn-success btn-sm"
                    disabled={!canChangeStatus(item.status, "in_progress")}
                    onClick={() => handleStatus(item, "in_progress")}
                  >
                    In progress
                  </button>

                  <button
                    className="btn btn-secondary btn-sm"
                    disabled={!canChangeStatus(item.status, "skipped")}
                    onClick={() => handleStatus(item, "skipped")}
                  >
                    Skip
                  </button>

                  <button
                    className="btn btn-primary btn-sm"
                    disabled={!canChangeStatus(item.status, "done")}
                    onClick={() => handleStatus(item, "done")}
                  >
                    Done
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

export default Queue;
