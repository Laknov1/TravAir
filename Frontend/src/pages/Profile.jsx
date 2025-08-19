import React, { useState, useEffect } from "react";
import "./Profile.css";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
  });
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:8080/api/users/${user.id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setProfile({ name: data.name, email: data.email, password: "" });
        }
      } catch {}
      setLoading(false);
    };
    if (user?.id) fetchProfile();

  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8080/api/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          name: profile.name,
          email: profile.email,
          password: profile.password || undefined,
        }),
      });
      if (res.ok) {
        setMessage("Profile updated successfully!");
        setEditing(false);
        
        localStorage.setItem(
          "user",
          JSON.stringify({ ...user, name: profile.name, email: profile.email })
        );
      } else {
        setMessage("Failed to update profile.");
      }
    } catch {
      setMessage("Network error. Please try again.");
    }
    setLoading(false);
  };

  if (!user) return <div className="profile-container">Not logged in.</div>;

  return (
    <div className="profile-container">
      <h2 className="profile-title">Profile</h2>
      {loading && <div className="profile-loading">Loading...</div>}
      <div className="profile-content">
        {editing ? (
          <form onSubmit={handleProfileUpdate} className="profile-form">
            <div className="profile-form-group">
              <label className="profile-label">Name</label>
              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
                required
                className="profile-input"
                placeholder="Enter your name"
              />
            </div>
            <div className="profile-form-group">
              <label className="profile-label">Email</label>
              <input
                name="email"
                type="email"
                value={profile.email}
                onChange={handleChange}
                required
                className="profile-input"
                placeholder="Enter your email"
              />
            </div>
            <div className="profile-form-group">
              <label className="profile-label">New Password (optional)</label>
              <input
                name="password"
                type="password"
                value={profile.password}
                onChange={handleChange}
                className="profile-input"
                placeholder="Enter new password"
              />
            </div>
            <div className="profile-button-group">
              <button
                type="submit"
                className="profile-btn profile-btn-primary"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="profile-btn profile-btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-info">
            <div className="profile-info-item">
              <span className="profile-info-label">Name:</span>
              <span className="profile-info-value">{profile.name}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-label">Email:</span>
              <span className="profile-info-value">{profile.email}</span>
            </div>
            <div className="profile-info-item">
              <span className="profile-info-label">Role:</span>
              <span className="profile-info-value">{user.role}</span>
            </div>
            <button
              onClick={() => setEditing(true)}
              className="profile-btn profile-btn-primary"
            >
              Edit Profile
            </button>
          </div>
        )}
        {message && (
          <div
            className={`profile-message ${
              message.includes("success")
                ? "profile-message-success"
                : "profile-message-error"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
