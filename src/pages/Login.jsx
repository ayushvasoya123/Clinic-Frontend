import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {

 const { login } = useAuth();
 const navigate = useNavigate();

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");
 const [isSubmitting, setIsSubmitting] = useState(false);

 const handleSubmit = async (e) => {
   e.preventDefault();
   if (isSubmitting) return;

   const cleanEmail = email.trim();
   const cleanPassword = password.trim();

   if (!cleanEmail || !cleanPassword) {
     alert("Email and password are required.");
     return;
   }

   setIsSubmitting(true);
   const result = await login(cleanEmail, cleanPassword);
   setIsSubmitting(false);

   if(result.success){
     navigate("/dashboard");
   }else{
     alert(result.message);
   }
 };

 return (
   <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light bg-gradient">
     <div className="card shadow-sm border-0 w-100" style={{ maxWidth: "420px" }}>
       <div className="card-body p-4">
         <h2 className="card-title text-center mb-2">Welcome Back</h2>
         <p className="text-center text-muted mb-4">Sign in to continue to your Clinic dashboard.</p>

         <form onSubmit={handleSubmit}>
           <div className="mb-3">
             <label className="form-label">Email address</label>
             <input
               type="email"
               className="form-control"
               placeholder="name@example.com"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               autoComplete="email"
               required
             />
           </div>

           <div className="mb-4">
             <label className="form-label">Password</label>
             <input
               type="password"
               className="form-control"
               placeholder="••••••••"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               minLength={6}
               autoComplete="current-password"
               required
             />
           </div>

           <button className="btn btn-primary w-100" type="submit" disabled={isSubmitting}>
             {isSubmitting ? "Logging in..." : "Login"}
           </button>
         </form>
       </div>
     </div>
   </div>
 );
}

export default Login;
