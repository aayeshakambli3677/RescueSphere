import { useState } from "react";
import { Shield, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="login-page">

      <div className="login-container">

        <div className="login-card">

          <div className="login-brand">

            <div className="brand-icon">
              <Shield size={30} />
            </div>

            <div>
              <h1>RescueSphere</h1>
              <p>AI-Powered Disaster Rescue System</p>
            </div>

          </div>

          <div className="login-heading">
            <h2>Welcome Back</h2>
            <p>
              Sign in to access the rescue command center
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="input-group">

              <label>Email Address</label>

              <div className="input-wrapper">

                <Mail size={19} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

              </div>

            </div>

            <div className="input-group">

              <label>Password</label>

              <div className="input-wrapper">

                <Lock size={19} />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            <div className="login-options">

              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  alert("Password recovery will be available soon.")
                }
              >
                Forgot password?
              </button>

            </div>

            <button
              type="submit"
              className="login-button"
            >
              Sign In
            </button>

          </form>

          <div className="login-footer">
            <span>RescueSphere AI Framework</span>
            <span>•</span>
            <span>Secure Command Access</span>
          </div>

        </div>

      </div>

    </div>
  );
}