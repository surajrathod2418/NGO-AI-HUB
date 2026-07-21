import { useEffect, useState } from "react";
import { getVolunteers, registerVolunteer } from "../services/api";

function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadVolunteers() {
      try {
        const data = await getVolunteers();
        if (isMounted) {
          setVolunteers(data.volunteers || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Unable to load volunteers.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadVolunteers();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors((current) => ({
      ...current,
      [e.target.name]: "",
    }));
    setError("");
    setSuccessMessage("");
  };

  const validate = () => {
    const validation = {};
    if (!form.name.trim()) validation.name = "Name is required.";
    if (!form.email.trim()) validation.email = "Email is required.";
    if (!form.skills.trim()) validation.skills = "Skill or interest is required.";
    return validation;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);

    try {
      await registerVolunteer(form);
      setVolunteers((current) => [...current, { ...form, id: current.length + 1 }]);
      setForm({ name: "", email: "", skills: "" });
      setSuccessMessage("Volunteer registered successfully.");
    } catch (err) {
      setError(err.message || "Unable to add volunteer.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Volunteers</p>
        <h2>Volunteer opportunities and sign-up</h2>
      </div>

      <div className="info-section">
        <p>
          Join the volunteer network and offer support for causes that matter.
          Submit your details below and we’ll share opportunities that match your skillset.
        </p>
      </div>

      <div className="register-card">
        <div className="register-header">
          <h2>Become a Volunteer</h2>
          <p>Submit your details and join the NGO AI HUB volunteer community.</p>
        </div>

        <form className="ngo-form" onSubmit={handleSubmit} noValidate>
          {error && <p className="status-error">{error}</p>}
          {successMessage && <p className="status-success">{successMessage}</p>}

          <div className={`input-group ${errors.name ? "input-error" : ""}`}>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          {errors.name && <p className="field-error">{errors.name}</p>}

          <div className={`input-group ${errors.email ? "input-error" : ""}`}>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          {errors.email && <p className="field-error">{errors.email}</p>}

          <div className={`input-group ${errors.skills ? "input-error" : ""}`}>
            <input
              type="text"
              name="skills"
              placeholder="Skills or interests"
              value={form.skills}
              onChange={handleChange}
            />
          </div>
          {errors.skills && <p className="field-error">{errors.skills}</p>}

          <button className="submit-button" disabled={submitting}>
            {submitting ? "Submitting..." : "Join as Volunteer"}
          </button>
        </form>
      </div>

      {loading && <p>Loading volunteers...</p>}
      {!loading && !error && volunteers.length === 0 && (
        <div className="empty-state-card">
          <h3>No volunteers have joined yet.</h3>
          <p>Be the first to join the volunteer network.</p>
        </div>
      )}

      <div className="card-list">
        {volunteers.map((volunteer) => (
          <article key={volunteer.id} className="content-card">
            <div className="card-heading">
              <h3>{volunteer.name}</h3>
              <span className="tag">Volunteer</span>
            </div>
            <p>{volunteer.skills}</p>
            <p>{volunteer.email}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Volunteers;
