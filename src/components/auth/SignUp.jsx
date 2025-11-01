import React, { useState } from "react";
import axios from "axios";

function SignUp() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    company: "",
    job: "",
    country: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/v1/auth/register", form);
      alert("Register berhasil. Silahkan login.");
      window.location.href = "/login";
    } catch (err) {
      console.log(err);
      alert("Register gagal.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="fullName" placeholder="Nama" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} />
      <input name="company" placeholder="Company" onChange={handleChange} />
      <input name="job" placeholder="Job" onChange={handleChange} />
      <input name="country" placeholder="Country" onChange={handleChange} />
      <button type="submit">Sign Up</button>
    </form>
  );
}

export default SignUp;