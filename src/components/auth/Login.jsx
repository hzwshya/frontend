import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/v1/auth/login", {
        email,
        password,
      });

      // ambil token + user
      const { token, user } = res.data;

      // simpan token dan user
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // redirect ke dashboard
      window.location.href = "/dashboard";

    } catch (err) {
      console.log(err);
      alert("Login gagal");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;