import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../utils/axios";

function Users() {

  const [users, setUsers] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    phone: ""
  });

  const fetchUsers = async () => {
    const res = await api.get("/admin/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role,
      ...(form.phone.trim() ? { phone: form.phone.trim() } : {}),
    };

    if (!payload.name || !payload.email || !payload.password) {
      alert("Name, email and password are required");
      return;
    }

    if (payload.phone && !/^[0-9+\-\s]{10,15}$/.test(payload.phone)) {
      alert("Phone should be 10 to 15 characters (numbers, +, -, spaces).");
      return;
    }

    try {
      setIsSubmitting(true);
      await api.post("/admin/users", payload);

      setForm({
        name: "",
        email: "",
        password: "",
        role: "patient",
        phone: ""
      });

      await fetchUsers();
    } catch (err) {
      alert(err.response?.data?.error || "Error adding user");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>

      <div className="container mt-4">

        <h3 className="mb-4 text-success fw-bold">
          Clinic Users
        </h3>

        <div className="card mb-4 shadow-sm border-0 rounded-4">
          <div className="card-body">

            <h5 className="mb-3">
              Add receptionist, doctor, or patient
            </h5>

            <form onSubmit={handleSubmit} className="row g-3">

              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  minLength={3}
                />
              </div>

              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
              </div>

              <div className="col-md-4">
                <select
                  className="form-select"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                  <option value="receptionist">Receptionist</option>
                </select>
              </div>

              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  pattern="^[0-9+\-\s]{10,15}$"
                  title="Use 10 to 15 characters: numbers, +, -, spaces"
                />
              </div>

              <div>
                <button className="btn btn-success" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Adding..." : "Add User"}
                </button>
              </div>

            </form>

          </div>
        </div>

        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body">

            <h5 className="mb-3">
              Users in this clinic
            </h5>

            <table className="table">

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Phone</th>
         
                </tr>
              </thead>

              <tbody>

                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className="badge bg-info text-dark">
                        {u.role}
                      </span>
                    </td>
                    <td>{u.phone || "-"}</td>
                   
                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        </div>

      </div>

    </Layout>
  );
}

export default Users;
