import React, { useState } from "react";

const initialState = {
  name: "",
  email: "",
  password: "",
};

export function AuthForm({ mode, onSubmit, loading }) {
  const [formData, setFormData] = useState(initialState);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload =
      mode === "register"
        ? formData
        : {
            email: formData.email,
            password: formData.password,
          };

    onSubmit(payload);
  };

  return (
    <form className="stacked-form" onSubmit={handleSubmit}>
      {mode === "register" ? (
        <label>
          <span>Name</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </label>
      ) : null}

      <label>
        <span>Email</span>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
        />
      </label>

      <label>
        <span>Password</span>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Minimum 8 chars, mixed case, number"
          required
        />
      </label>

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? "Please wait..." : mode === "register" ? "Create account" : "Sign in"}
      </button>
    </form>
  );
}
