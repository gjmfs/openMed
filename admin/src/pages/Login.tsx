import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [code, setCode] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const status = localStorage.getItem("status");
    if (status === "true") {
      navigate("/home");
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (code.length !== 8 || !/^\d{8}$/.test(code)) {
      setMessage("Please enter a valid 8-digit code.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters long.");
      return;
    }

    if (code === "12345678" && password === "password") {
      setMessage("Login successful!");
      localStorage.setItem("status", "true");
      navigate("/home");
    } else {
      setMessage("Invalid code or password.");
    }
  };

  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light p-3">
        <div
          className="card shadow-lg border rounded-lg"
          style={{ maxWidth: "400px", width: "100%" }}
        >
          <div className="card-body p-4 p-md-5">
            <h2 className="card-title text-center mb-4 fs-3 fw-bold text-dark">
              Login
            </h2>

            <form
              onSubmit={handleLogin}
              className="needs-validation"
              noValidate
            >
              <div className="mb-3">
                <label htmlFor="code" className="form-label text-secondary">
                  8-Digit Code
                </label>
                <input
                  id="code"
                  name="code"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{8}"
                  maxLength={8}
                  autoComplete="one-time-code"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="form-control form-control-lg rounded-md"
                  placeholder="Enter your 8-digit code"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label text-secondary">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control form-control-lg rounded-md"
                  placeholder="Enter your password"
                />
              </div>

              {message && (
                <div
                  className={`alert text-center py-2 px-3 mb-4 rounded-md ${
                    message.includes("successful")
                      ? "alert-success"
                      : "alert-danger"
                  }`}
                  role="alert"
                >
                  {message}
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 rounded-md shadow-sm"
                >
                  Log In
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
