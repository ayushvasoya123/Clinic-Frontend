import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { addPrescription } from "../services/doctorService";

function AddPrescription() {

  const { id } = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", duration: "" }
  ]);

  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!id || Number.isNaN(Number(id))) {
      alert("Please open this page from Today's Queue and select a patient.");
      navigate("/doctor-queue");
    }
  }, [id, navigate]);

  const handleChange = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const addMore = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const cleanedMedicines = medicines
      .map((m) => ({
        name: m.name.trim(),
        dosage: m.dosage.trim(),
        duration: m.duration.trim(),
      }))
      .filter((m) => m.name || m.dosage || m.duration);

    if (cleanedMedicines.length === 0) {
      alert("Please add at least one medicine.");
      return;
    }

    const hasIncompleteMedicine = cleanedMedicines.some(
      (m) => !m.name || !m.dosage || !m.duration
    );
    if (hasIncompleteMedicine) {
      alert("Each medicine must have name, dosage, and duration.");
      return;
    }

    try {
      setIsSubmitting(true);
      await addPrescription(id, {
        medicines: cleanedMedicines,
        notes: notes.trim(),
      });

      alert("Prescription saved");
      setMedicines([{ name: "", dosage: "", duration: "" }]);
      setNotes("");
    } catch (err) {
      alert(err.response?.data?.error || "Error saving prescription");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>

      <h3 className="text-success mb-4">Add Prescription</h3>

      <div className="card p-4 shadow-sm rounded-4">

        <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          value={id}
          disabled
        />

        {medicines.map((m, i) => (
          <div key={i} className="row mb-2">

            <div className="col">
              <input
                placeholder="Name"
                className="form-control"
                value={m.name}
                onChange={(e) => handleChange(i, "name", e.target.value)}
              />
            </div>

            <div className="col">
              <input
                placeholder="Dosage"
                className="form-control"
                value={m.dosage}
                onChange={(e) => handleChange(i, "dosage", e.target.value)}
              />
            </div>

            <div className="col">
              <input
                placeholder="Duration"
                className="form-control"
                value={m.duration}
                onChange={(e) => handleChange(i, "duration", e.target.value)}
              />
            </div>

          </div>
        ))}

        <button type="button" className="btn btn-light mb-3" onClick={addMore}>
          + Add medicine
        </button>

        <textarea
          className="form-control mb-3"
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button className="btn btn-success" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save Prescription"}
        </button>

        </form>

      </div>

    </Layout>
  );
}

export default AddPrescription;
