import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBuilding,
  FaMapMarkerAlt,
  FaPhone,
  FaGlobe,
  FaRegFileAlt,
} from "react-icons/fa";
import { registerNGO } from "../services/api";

function NGORegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    ngo_name: "",
    description: "",
    city: "",
    state: "",
    phone: "",
    website: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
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
    if (!form.ngo_name.trim()) validation.ngo_name = "NGO name is required.";
    if (!form.description.trim()) validation.description = "Description is required.";
    if (!form.city.trim()) validation.city = "City is required.";
    if (!form.state.trim()) validation.state = "State is required.";
    if (!form.phone.trim()) validation.phone = "Phone number is required.";
    return validation;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    setSuccessMessage("");

    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setLoading(true);

    try {
      await registerNGO(form);
      setSuccessMessage("NGO registered successfully. Redirecting...");
      setTimeout(() => navigate("/ngos"), 900);
    } catch (err) {
      setApiError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <div className="register-card">
        <div className="register-header">
          <p className="eyebrow">NGO registration</p>
          <h2>Register your organization</h2>
          <p>
            Add your NGO to the platform so volunteers and supporters can find you.
          </p>
        </div>

        <form className="ngo-form" onSubmit={handleSubmit} noValidate>
          {apiError && <p className="status-error">{apiError}</p>}
          {successMessage && <p className="status-success">{successMessage}</p>}

          <div className="form-grid">
            <div className={`input-group ${errors.ngo_name ? "input-error" : ""}`}>
              <FaBuilding />
              <input
                type="text"
                name="ngo_name"
                placeholder="NGO Name"
                value={form.ngo_name}
                onChange={handleChange}
              />
            </div>
            {errors.ngo_name && <p className="field-error">{errors.ngo_name}</p>}

            <div className={`input-group full-width ${errors.description ? "input-error" : ""}`}>
              <FaRegFileAlt />
              <textarea
                name="description"
                placeholder="Describe your NGO..."
                value={form.description}
                onChange={handleChange}
              />
            </div>
            {errors.description && <p className="field-error">{errors.description}</p>}

            <div className={`input-group ${errors.city ? "input-error" : ""}`}>
              <FaMapMarkerAlt />
              <input
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />
            </div>
            {errors.city && <p className="field-error">{errors.city}</p>}

            <div className={`input-group ${errors.state ? "input-error" : ""}`}>
              <FaMapMarkerAlt />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={form.state}
                onChange={handleChange}
              />
            </div>
            {errors.state && <p className="field-error">{errors.state}</p>}

            <div className={`input-group ${errors.phone ? "input-error" : ""}`}>
              <FaPhone />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            {errors.phone && <p className="field-error">{errors.phone}</p>}

            <div className="input-group">
              <FaGlobe />
              <input
                type="url"
                name="website"
                placeholder="Website"
                value={form.website}
                onChange={handleChange}
              />
            </div>
          </div>

          <button className="submit-button" disabled={loading}>
            {loading ? "Registering..." : "Register NGO"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default NGORegister;