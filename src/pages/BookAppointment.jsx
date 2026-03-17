import { useState } from "react";
import Layout from "../components/Layout";
import { bookAppointment } from "../services/appointmentService";

function BookAppointment() {

  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const isValidTimeSlot = (value) => {
    const match = value.match(/^([01]\d|2[0-3]):([0-5]\d)-([01]\d|2[0-3]):([0-5]\d)$/);
    if (!match) return false;

    const startHour = Number(match[1]);
    const startMinute = Number(match[2]);
    const endHour = Number(match[3]);
    const endMinute = Number(match[4]);

    const startTotal = startHour * 60 + startMinute;
    const endTotal = endHour * 60 + endMinute;

    return endTotal > startTotal;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanDate = date.trim();
    const cleanTimeSlot = timeSlot.trim();

    if (!cleanDate || !cleanTimeSlot) {
      alert("Date and time slot are required.");
      return;
    }

    if (cleanDate < today) {
      alert("Please select today or a future date.");
      return;
    }

    if (!isValidTimeSlot(cleanTimeSlot)) {
      alert("Use valid time format like 10:00-10:15.");
      return;
    }

    try {
      setIsSubmitting(true);
      await bookAppointment({
        appointmentDate: cleanDate,
        timeSlot: cleanTimeSlot
      });

      alert("Appointment booked");
      setDate("");
      setTimeSlot("");

    } catch (err) {
      alert(err.response?.data?.error || "Error booking appointment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>

      <h3 className="text-success mb-4">Book Appointment</h3>

      <div className="card p-4 shadow-sm rounded-4">

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Date</label>
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={today}
              required
            />
          </div>

          <div className="mb-3">
            <label>Time Slot</label>
            <input
              type="text"
              placeholder="10:00-10:30"
              className="form-control"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              pattern="^([01]\d|2[0-3]):([0-5]\d)-([01]\d|2[0-3]):([0-5]\d)$"
              required
            />
          </div>

          <button className="btn btn-success" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Booking..." : "Book"}
          </button>

        </form>

      </div>

    </Layout>
  );
}

export default BookAppointment;
