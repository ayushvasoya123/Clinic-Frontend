import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { addReport } from "../services/doctorService";

function AddReport() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [diagnosis, setDiagnosis] = useState("");
  const [testRecommended, setTestRecommended] = useState("");
  const [remarks, setRemarks] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!id || Number.isNaN(Number(id))) {
      alert("Please open this page from Today's Queue and select a patient.");
      navigate("/doctor-queue");
    }
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!diagnosis.trim()) {
      alert("Diagnosis is required.");
      return;
    }

    try {
      setIsSubmitting(true);
      await addReport(id, {
        diagnosis: diagnosis.trim(),
        testRecommended: testRecommended.trim(),
        remarks: remarks.trim()
      });

      alert("Report saved");
      setDiagnosis("");
      setTestRecommended("");
      setRemarks("");
    } catch (err) {
      alert(err.response?.data?.error || "Error saving report");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>

      <h3 className="text-success mb-4">Add Medical Report</h3>

      <div className="card p-4 shadow-sm rounded-4">

        <form onSubmit={handleSubmit}>

        <input className="form-control mb-3" value={id} disabled />

        <input
          placeholder="Diagnosis"
          className="form-control mb-3"
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
          minLength={3}
          required
        />

        <input
          placeholder="Test recommended"
          className="form-control mb-3"
          value={testRecommended}
          onChange={(e) => setTestRecommended(e.target.value)}
        />

        <textarea
          placeholder="Remarks"
          className="form-control mb-3"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />

        <button className="btn btn-success" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save Report"}
        </button>

        </form>

      </div>

    </Layout>
  );
}

export default AddReport;
