import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const formChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitLogin = async (event) => {
    event.preventDefault();

    const response = await fetch(`${API_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      navigate("/account");
    }
  };

  return (
    <>
      <h1>Log in</h1>
      <form onSubmit={submitLogin}>
        <label>
          Email:
          <input name="email" value={formData.email} onChange={formChange} />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={formChange}
          />
        </label>
        <button type="submit">Login</button>
      </form>
    </>
  );
}
