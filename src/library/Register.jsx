import { API_URL } from "../api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch(`${API_URL}/users/register`, {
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
      <h1>Register Your Account</h1>
      <form onSubmit={submit}>
        <label>
          First Name
          <input
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
          />
        </label>

        <label>
          Last Name
          <input
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
          />
        </label>

        <label>
          Email
          <input name="email" value={formData.email} onChange={handleChange} />
        </label>

        <label>
          Password
          <input
            name="password"
            value={formData.password}
            onChange={handleChange}
            type="password"
          />
        </label>

        <button type="submit">Register</button>
      </form>
    </>
  );
}
