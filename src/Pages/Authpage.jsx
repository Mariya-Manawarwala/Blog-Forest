import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const { login, register } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    let res;
    if (isLogin) {
      res = login(formData.email, formData.password);
    } else {
      res = register(formData.name, formData.email, formData.password);
    }

    if (res.success) {
      navigate("/profile");
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-2xl shadow-xl animate-in fade-in-up duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif font-bold mb-2">
          {isLogin ? "Welcome Back" : "Join the Forest"}
        </h2>
        <p className="text-light-muted dark:text-dark-muted">
          Enter your details to access your workspace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-brand focus:outline-none"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        )}
        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-3 rounded bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-brand focus:outline-none"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-brand focus:outline-none"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          required
        />

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <Button type="submit" className="w-full py-3 mt-4">
          {isLogin ? "Sign In" : "Create Account"}
        </Button>
      </form>

      <p className="text-center mt-6 text-sm text-light-muted">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-brand font-bold underline decoration-transparent hover:decoration-brand transition-all"
        >
          {isLogin ? "Register" : "Login"}
        </button>
      </p>
    </div>
  );
};

export default AuthPage;
