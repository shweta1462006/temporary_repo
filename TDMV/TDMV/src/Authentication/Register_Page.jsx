
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Register() {

    const api = axios.create({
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

    const submitbutton = async (e) => {
        e.preventDefault();

        try {
            console.log("Sending Data:", user);

            const response = await api.post("/reg", user);

            console.log("Success:", response.data);

            alert("User Created Successfully");

            setUser({
                username: "",
                password: ""
            });

        } catch (error) {
            console.log("Error:", error);
            console.log("Backend Response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100"
            style={{
                background: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >
            <div className="card bg-dark text-light p-4 shadow-lg border-0 rounded-4"
                style={{ width: "380px" }}>

                <div className="text-center mb-4">
                    <h2 className="fw-bold">Register</h2>
                    <p className="text-secondary">
                        Welcome to MovieHub 🎬
                    </p>
                </div>

                <form onSubmit={submitbutton}>

                    <div className="mb-3">
                        <label className="form-label">
                            Username
                        </label>

                        <input
                            name="username"
                            value={user.username}
                            onChange={handlechange}
                            type="text"
                            className="form-control bg-secondary bg-opacity-25 border-0 text-light"
                            placeholder="Enter username"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label">
                            Password
                        </label>

                        <input
                            name="password"
                            value={user.password}
                            onChange={handlechange}
                            type="password"
                            className="form-control bg-secondary bg-opacity-25 border-0 text-light"
                            placeholder="Enter password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn w-100 text-white fw-bold"
                        style={{
                            background: "linear-gradient(90deg,#ff4d4d,#ff1a1a)",
                            border: "none"
                        }}
                    >
                        Register
                    </button>

                </form>

                <p className="text-center text-secondary mt-4 mb-0">
                    Already have an account?{" "}
                    <Link to="/login"
                        className="text-decoration-none fw-semibold"
                        style={{ color: "#ff4d4d" }}>
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}