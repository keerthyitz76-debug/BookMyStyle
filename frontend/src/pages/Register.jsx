import { Link } from "react-router-dom";
import { useState } from "react";   
import "./Auth.css";
import axios from "axios";

function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setPassword2] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

    try {
        const response = await axios.post(
            "http://127.0.0.1:8000/api/auth/register/",
            {
                username: username,
                email: email,
                password: password,
                password2: password2,
            }
        );

        console.log(response.data);

        alert("Registration successful!");

    } catch (error) {
    console.log("REGISTER ERROR:", error);
    console.log("SERVER RESPONSE:", error.response?.data);

    alert(
        JSON.stringify(
            error.response?.data || "Server connection failed"
        )
    );
}
};
  return (
    <div className="auth-page">

      <div className="auth-brand">

        <Link to="/">
          Glow<span>Book</span>
        </Link>

        <div className="brand-content">

          <p>JOIN GLOWBOOK</p>

          <h1>
            Find your
            <br />
            perfect style.
          </h1>

          <span>
            Create an account and start booking
            your favorite salons.
          </span>

        </div>

      </div>


      <div className="auth-form-container">

        <div className="auth-form">

          <Link to="/" className="mobile-logo">
            Glow<span>Book</span>
          </Link>

          <p className="form-label">
            GET STARTED
          </p>

          <h2>Create account</h2>

          <p className="form-description">
            Join GlowBook and book your next
            beauty appointment.
          </p>


          <form onSubmit={handleSubmit}>

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />


            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />


            <label>Password</label>

           <input
  type="password"
  value={password2}
  onChange={(e) => setPassword2(e.target.value)}
  placeholder="Confirm password"
  required
/>


            <label>Confirm Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
            />


            <button
              type="submit"
              className="auth-button"
            >
              Create Account
            </button>

          </form>


          <p className="switch-auth">

            Already have an account?

            <Link to="/login">
              {" "}Sign in
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;