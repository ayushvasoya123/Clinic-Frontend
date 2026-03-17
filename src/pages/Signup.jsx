import React, { useState } from "react";
import api from "../utils/axios";
import { useNavigate } from "react-router-dom";

function Signup(){

const navigate = useNavigate();

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");
const [role,setRole] = useState("waiter");
const [isSubmitting, setIsSubmitting] = useState(false);

const handleSubmit = async (e)=>{
 e.preventDefault();
 if (isSubmitting) return;

 const cleanUsername = username.trim();
 const cleanPassword = password.trim();

 if (!cleanUsername || !cleanPassword) {
   alert("Username and password are required.");
   return;
 }

 if (cleanPassword.length < 6) {
   alert("Password must be at least 6 characters.");
   return;
 }

 try{
   setIsSubmitting(true);

   await api.post("/users/signup",{
     UserName: cleanUsername,
     Password: cleanPassword,
     UserRole: role,
     RestaurantID: 789
   });

   alert("User Created Successfully");

   navigate("/login");

 }catch(err){
   alert(err.response?.data?.error || "Signup Failed");
 } finally {
   setIsSubmitting(false);
 }

};

return(

<div className="min-vh-100 d-flex align-items-center justify-content-center bg-light bg-gradient">
  <div className="card shadow-sm border-0 w-100" style={{ maxWidth: "420px" }}>
    <div className="card-body p-4">
      <h2 className="card-title text-center mb-2">Create Account</h2>
      <p className="text-center text-muted mb-4">Create your account to get started.</p>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input
            className="form-control"
            placeholder="Enter username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            minLength={3}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            minLength={6}
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Role</label>
          <select
            className="form-select"
            value={role}
            onChange={(e)=>setRole(e.target.value)}
            required
          >
            <option value="waiter">Waiter</option>
            <option value="manager">Manager</option>
            <option value="cashier">Cashier</option>
          </select>
        </div>

        <button className="btn btn-primary w-100" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Signup"}
        </button>
      </form>
    </div>
  </div>
</div>

);

}

export default Signup;
