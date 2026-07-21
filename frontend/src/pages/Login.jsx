import { useState } from "react";
import { loginUser } from "../services/api";

function Login() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
    setErrors((current) => ({
      ...current,
      [e.target.name]: "",
    }));
    setApiError("");
  };

  const validate = () => {
    const validation = {};
    if (!credentials.email.trim()) validation.email = "Email is required.";
    if (!credentials.password.trim()) validation.password = "Password is required.";
    return validation;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setLoading(true);

    try {
      const data = await loginUser(credentials);
      localStorage.setItem("accessToken", data.access_token);
      setSuccessMessage("Successfully logged in.");
      setTimeout(() => window.location.replace("/"), 800);
    } catch (err) {
      setApiError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <div className="register-card">
        <div className="register-header">
          <p className="eyebrow">Login</p>
          <h2>Access your account</h2>
          <p>Use your registered email and password to sign in.</p>
        </div>

        <form className="ngo-form" onSubmit={handleSubmit} noValidate>
          {apiError && <p className="status-error">{apiError}</p>}
          {successMessage && <p className="status-success">{successMessage}</p>}

          <div className={`input-group ${errors.email ? "input-error" : ""}`}>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={credentials.email}
              onChange={handleChange}
            />
          </div>
          {errors.email && <p className="field-error">{errors.email}</p>}

          <div className={`input-group ${errors.password ? "input-error" : ""}`}>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={credentials.password}
              onChange={handleChange}
            />
          </div>
          {errors.password && <p className="field-error">{errors.password}</p>}

          <button className="submit-button" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Login;
