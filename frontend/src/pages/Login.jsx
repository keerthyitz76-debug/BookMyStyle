import { Link } from "react-router-dom";
import "./Auth.css";
import { useState } from "react";
import axios from "axios";

function Login() {
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await axios.post(
            "http://127.0.0.1:8000/api/auth/login/",
            {
                email: email,
                password: password
            }
        );

        console.log("LOGIN SUCCESS:", response.data);

        // Save JWT tokens
        localStorage.setItem("access", response.data.access);
        localStorage.setItem("refresh", response.data.refresh);

        // Save user information
        localStorage.setItem(
            "user",
            JSON.stringify(response.data.user)
        );

        alert("Login successful!");

    } catch (error) {
        console.log("LOGIN ERROR:", error);
        console.log("SERVER RESPONSE:", error.response?.data);

        alert(
            JSON.stringify(
                error.response?.data || "Login failed"
            )
        );
    }
};
  return (
    <div className="auth-page">

      <div className="auth-brand">
        <Link to="/">Book<span>MY</span>Style</Link>

        <div className="brand-content">
          <p>BEAUTY & WELLNESS</p>
          <h1>
            Your STYLE.
            <br />
            Your TIME.
          </h1>
          <span>
            Discover salons and book your perfect appointment.
          </span>
        </div>
      </div>


      <div className="auth-form-container">

        <div className="auth-form">

          <Link to="/" className="mobile-logo">
            Book<span>MY</span>Style
          </Link>

          <p className="form-label">WELCOME BACK</p>

          <h2>Sign in</h2>

          <p className="form-description">
            Sign in to manage your salon appointments.
          </p>


          <form onSubmit={handleSubmit}>

            <label>Email</label>

            <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Enter your email"
/>


            <div className="password-label">

              <label>Password</label>

              <a href="/">Forgot password?</a>

            </div>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />


            <button type="submit" className="auth-button">
              
              login
            </button>

          </form>


          <div className="auth-divider">
            <span>OR</span>
          </div>


          <p className="switch-auth">
            Don't have an account?
            <Link to="/register"> Create account</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;