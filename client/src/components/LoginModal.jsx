import { useState, useEffect, useContext } from "react";
import { login } from "../utils/auth";
import { AuthContext } from "../contexts/AuthContext";
import "../blocks/modal.css";

function LoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { handleLogin } = useContext(AuthContext);

  useEffect(() => {
    if (isOpen) {
      setEmail("");
      setPassword("");
      setError("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    login(email, password)
      .then((data) => {
        handleLogin(data.token, data.user);
        setEmail("");
        setPassword("");
        onClose();
      })
      .catch((err) => {
        setError(err.message || "Invalid email or password");
      })
      .finally(() => setIsSubmitting(false));
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal" onClick={handleOverlayClick}>
      <div className="modal__content">
        <button className="modal__close" onClick={onClose}>
          &times;
        </button>
        <h2 className="modal__title">Admin Login</h2>
        <form onSubmit={handleSubmit} className="modal__form" autoComplete="off">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="modal__input"
            autoComplete="off"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="modal__input"
            autoComplete="new-password"
          />
          {error && <p className="modal__error">{error}</p>}
          <button
            type="submit"
            className="modal__submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginModal;
