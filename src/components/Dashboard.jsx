import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [error, setError] = useState("");
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        setError("");

        try {
            await logout();
            navigate("/login");
        } catch {
            setError("Failed to log out");
        }
    }

    return (
        <div className="dashboard-container">
            <div className="card dashboard-card">
                <h2 className="title">Profile</h2>
                {error && <div className="alert error">{error}</div>}
                <div className="profile-info">
                    <strong>Email:</strong> {currentUser.email}
                </div>
                <div className="profile-actions">
                    <button onClick={handleLogout} className="btn-secondary">
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
}
