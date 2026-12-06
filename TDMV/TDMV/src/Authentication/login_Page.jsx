import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ setUsername }) {
const navigate = useNavigate();
  let api = axios.create({
    baseURL: "http://localhost:3000/user"
  });

  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const handlechange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const submitbutton = (e) => {
    e.preventDefault();

    api({
      url: "/log",
      method: "POST",
      data: {
        ...user,
        id: Date.now()
      }
    })
      .then(() => {

        setUsername(user.username); // ✅ update navbar state
navigate("/");
        localStorage.setItem("username", user.username);

        alert("Login Successful");
        

        setUser({
          username: "",
          password: ""
        });

      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background:
          "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="card bg-dark text-light p-4 shadow-lg border-0 rounded-4"
        style={{ width: "380px" }}
      >
        {/* Heading */}
        <div className="text-center mb-4">
          <h2 className="fw-bold">Login</h2>
          <p className="text-secondary">
            Welcome back to MovieHub 🎬
          </p>
        </div>

        {/* Form */}
        <form onSubmit={submitbutton}>

          {/* Username */}
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              value={user.username}
              onChange={handlechange}
              name="username"
              type="text"
              className="form-control bg-secondary bg-opacity-25 border-0 text-light"
              placeholder="Enter username"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              value={user.password}
              onChange={handlechange}
              name="password"
              type="password"
              className="form-control bg-secondary bg-opacity-25 border-0 text-light"
              placeholder="Enter password"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="btn w-100 text-white fw-bold"
            style={{
              background: "linear-gradient(90deg,#ff4d4d,#ff1a1a)",
              border: "none",
            }}
          >
            Login
          </button>

        </form>

        {/* Bottom Text */}
        <p className="text-center text-secondary mt-4 mb-0">
          Don’t have an account?{" "}
          <Link to="/register">
            <span style={{ color: "#ff4d4d", cursor: "pointer" }}>
              Register
            </span>
          </Link>
        </p>

      </div>
    </div>
  );
}