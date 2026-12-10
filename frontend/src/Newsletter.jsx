
import { useState } from "react";
import axios from "axios";
import {
  ArrowUpRight,
  Mail,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const API_URL =
    import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setMessage("");
    setSuccess(false);

    const cleanEmail = email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/api/subscribe`,
        { email: cleanEmail },
        { headers: { "Content-Type": "application/json" } }
      );

      setSuccess(true);
      setMessage(
        response.data.message || "Thank you for subscribing!"
      );
      setEmail("");

    } catch (error) {
      setSuccess(false);

      if (error.response?.status === 409) {
        setMessage("This email is already subscribed!");
      } else if (error.response?.status === 422) {
        setMessage("Please enter a valid email address.");
      } else {
        setMessage(
          error.response?.data?.detail ||
          "Unable to subscribe. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="newsletter-section" id="newsletter">
      <div className="newsletter-container">

        <div className="newsletter-icon">
          <Mail size={25} />
        </div>

        <span className="eyebrow">THE PTO UPDATE</span>

        <h2>
          Stay ahead of
          <span> what's next.</span>
        </h2>

        <p>
          Get pharmaceutical industry insights, emerging trends
          and important updates delivered straight to your inbox.
        </p>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <div className="newsletter-input">
            <Mail size={18} />

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              aria-label="Email address"
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Subscribing..." : "Subscribe"}

            {!loading && <ArrowUpRight size={18} />}
          </button>
        </form>

        {message && (
          <div
            className={`newsletter-message ${
              success ? "success" : "error"
            }`}
            role="status"
          >
            {success ? (
              <CheckCircle2 size={17} />
            ) : (
              <AlertCircle size={17} />
            )}

            {message}
          </div>
        )}

        <span className="newsletter-privacy">
          No spam. Just relevant industry insights.
        </span>

      </div>
    </section>
  );
}

export default Newsletter;
