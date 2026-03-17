import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getQueue } from "../services/queueService";

function TvDisplay() {

  const [date, setDate] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setDate(today);
    fetchData(today);

    const interval = setInterval(() => {
      fetchData(today);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchData = async (selectedDate) => {
    try {
      const res = await getQueue(selectedDate);
      setData(res.data);
    } catch {
      alert("Error fetching queue");
    }
  };

  return (
    <Layout>

      <h3 className="text-success mb-4 fw-bold">TV display – Queue</h3>

      <div className="card p-5 shadow-sm rounded-4 bg-light">

        <div className="mb-4">
          <label className="form-label fw-semibold">Date</label>
          <input
            type="date"
            className="form-control form-control-lg"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              fetchData(e.target.value);
            }}
          />
        </div>

        <div className="d-flex flex-wrap gap-4 justify-content-start">

          {data && data.length > 0 ? (
            data.map((item) => (
              <div
                key={item.id}
                className="card shadow-md border-0 rounded-3"
                style={{ minWidth: "280px" }}
              >
                <div className="card-body d-flex align-items-center gap-4 p-4">

                  <div
                    className="bg-success text-white fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: "70px",
                      height: "70px",
                      borderRadius: "12px",
                      fontSize: "32px"
                    }}
                  >
                    {item.tokenNumber}
                  </div>

                  <div className="flex-grow-1">
                    <h6 className="mb-2 text-dark fw-bold" style={{ fontSize: "18px" }}>
                      {item.appointment?.patient?.name || "N/A"}
                    </h6>
                    <small className="text-muted">
                      Status: <span className="badge bg-warning text-dark">{item.status}</span>
                    </small>
                  </div>

                </div>
              </div>
            ))
          ) : (
            <div className="alert alert-info w-100" role="alert">
              No queue data available for this date.
            </div>
          )}

        </div>

      </div>

    </Layout>
  );
}

export default TvDisplay;