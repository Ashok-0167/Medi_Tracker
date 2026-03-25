import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const register = async () => {
    await axios.post("http://localhost:5000/api/auth/register", data);
    alert("Registered Successfully!");
    window.location.href = "/";
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Account</h2>

        <input
          placeholder="Name"
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

        <input
          placeholder="Email"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button onClick={register}>Register</button>

        <a href="/" className="link">
          Already have an account?
        </a>
      </div>
    </div>
  );
}