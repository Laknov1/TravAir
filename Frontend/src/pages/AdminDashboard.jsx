import React, { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";



const AdminDashboard = ({ section }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [airlines, setAirlines] = useState([]);
  const [operators, setOperators] = useState([]);
  const [form, setForm] = useState({ name: "", code: "", logoUrl: "" });
  const [opForm, setOpForm] = useState({
    name: "",
    email: "",
    password: "",
    airlineId: "",
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [contactMessages, setContactMessages] = useState([]);
  const [contactLoading, setContactLoading] = useState(false);

  useEffect(() => {
    if (section === "airlines") fetchAirlines();
    if (section === "operators") fetchOperators();
    if (!section) fetchContactMessages();
  }, [section]);

  const fetchAirlines = async () => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const headers = {};
      if (user?.token) {
        headers.Authorization = `Bearer ${user.token}`;
      }

      const res = await fetch("http://localhost:8080/api/airlines", { headers });
      if (res.status === 401) {
        setMsg("Your session has expired. Please log in again.");
        navigate("/login");
        return;
      }
      if (!res.ok) {
        setMsg("Failed to load airlines.");
        setAirlines([]);
        return;
      }
      setAirlines(await res.json());
    } catch {
      setMsg("Network error while loading airlines.");
      setAirlines([]);
    }
    setLoading(false);
  };
  const fetchOperators = async () => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const headers = {};
      if (user?.token) {
        headers.Authorization = `Bearer ${user.token}`;
      }

      const res = await fetch("http://localhost:8080/api/users", { headers });
      if (res.status === 401) {
        setMsg("Your session has expired. Please log in again.");
        navigate("/login");
        return;
      }
      if (!res.ok) {
        setMsg("Failed to load users.");
        setOperators([]);
        return;
      }
      let users = await res.json();
      users = users.filter((u) => u.role === "OPERATOR");
      setOperators(users);
      // Fetch airlines for operator form
      const airRes = await fetch("http://localhost:8080/api/airlines", { headers });
      if (airRes.status === 401) {
        setMsg("Your session has expired. Please log in again.");
        navigate("/login");
        return;
      }
      if (!airRes.ok) {
        setMsg("Failed to load airlines.");
        setAirlines([]);
      } else {
        setAirlines(await airRes.json());
      }
    } catch {
      setMsg("Network error while loading operators.");
      setOperators([]);
    }
    setLoading(false);
  };
  const fetchContactMessages = async () => {
    setContactLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const headers = {};
      if (user?.token) {
        headers.Authorization = `Bearer ${user.token}`;
      }

      const res = await fetch("http://localhost:8080/api/contact-messages", { headers });
      if (res.status === 401) {
        setMsg("Your session has expired. Please log in again.");
        navigate("/login");
        return;
      }
      if (!res.ok) {
        setContactMessages([]);
      } else {
        setContactMessages(await res.json());
      }
    } catch {
      setContactMessages([]);
    }
    setContactLoading(false);
  };
  const handleResolve = async (id) => {
    setContactLoading(true);
    const user = JSON.parse(localStorage.getItem("user"));
    const headers = {};
    if (user?.token) {
      headers.Authorization = `Bearer ${user.token}`;
    }

    await fetch(`http://localhost:8080/api/contact-messages/${id}`, {
      method: "DELETE",
      headers,
    });
    fetchContactMessages();
  };

  // Airline CRUD
  const handleAirlineChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleAirlineSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const headers = { "Content-Type": "application/json" };
      if (user?.token) {
        headers.Authorization = `Bearer ${user.token}`;
      }

      const res = await fetch("http://localhost:8080/api/airlines", {
        method: "POST",
        headers,
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMsg("Airline created!");
        setForm({ name: "", code: "", logoUrl: "" });
        fetchAirlines();
      } else setMsg("Failed to create airline.");
    } catch {
      setMsg("Network error.");
    }
    setLoading(false);
  };
  const handleAirlineDelete = async (id) => {
    if (!window.confirm("Delete this airline?")) return;
    setLoading(true);
    const user = JSON.parse(localStorage.getItem("user"));
    const headers = {};
    if (user?.token) {
      headers.Authorization = `Bearer ${user.token}`;
    }

    await fetch(`http://localhost:8080/api/airlines/${id}`, {
      method: "DELETE",
      headers,
    });
    fetchAirlines();
    setLoading(false);
  };

  // Operator CRUD
  const handleOpChange = (e) =>
    setOpForm({ ...opForm, [e.target.name]: e.target.value });
  const handleOpSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const headers = { "Content-Type": "application/json" };
      if (user?.token) {
        headers.Authorization = `Bearer ${user.token}`;
      }

      const res = await fetch(
        "http://localhost:8080/api/users/register-operator",
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            ...opForm,
            airlineId: Number(opForm.airlineId),
          }),
        }
      );
      if (res.ok) {
        setMsg("Operator created!");
        setOpForm({ name: "", email: "", password: "", airlineId: "" });
        fetchOperators();
      } else setMsg("Failed to create operator.");
    } catch {
      setMsg("Network error.");
    }
    setLoading(false);
  };
  const handleOpDelete = async (id) => {
    if (!window.confirm("Delete this operator?")) return;
    setLoading(true);
    const user = JSON.parse(localStorage.getItem("user"));
    const headers = {};
    if (user?.token) {
      headers.Authorization = `Bearer ${user.token}`;
    }

    await fetch(`http://localhost:8080/api/users/${id}`, {
      method: "DELETE",
      headers,
    });
    fetchOperators();
    setLoading(false);
  };

  if (!section) {
    return (
      <div className="dashboard-container">
        <h2>Admin Dashboard</h2>
        <h3>Contact Messages</h3>
        {contactLoading ? (
          <div>Loading messages...</div>
        ) : contactMessages.length === 0 ? (
          <div>No contact messages found.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Timestamp</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contactMessages.map((msg) => (
                <tr key={msg.id}>
                  <td>{msg.name}</td>
                  <td>{msg.email}</td>
                  <td>{msg.message}</td>
                  <td>
                    {msg.timestamp
                      ? new Date(msg.timestamp).toLocaleString()
                      : ""}
                  </td>
                  <td>
                    <button
                      onClick={() => handleResolve(msg.id)}
                      style={{ color: "green" }}
                    >
                      Resolve
                    </button>
                    <button
                      onClick={() => handleResolve(msg.id)}
                      style={{ color: "red", marginLeft: 8 }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h2>
        Admin: {section === "airlines" ? "Manage Airlines" : "Manage Operators"}
      </h2>
      <div style={{ margin: "2rem 0" }}>
        {section === "airlines" && (
          <>
            <form onSubmit={handleAirlineSubmit} style={{ maxWidth: 400 }}>
              <h3>Add Airline</h3>
              <input
                name="name"
                value={form.name}
                onChange={handleAirlineChange}
                placeholder="Name"
                required
                style={{ width: "100%", marginBottom: 8 }}
              />
              <input
                name="code"
                value={form.code}
                onChange={handleAirlineChange}
                placeholder="Code"
                required
                style={{ width: "100%", marginBottom: 8 }}
              />
              <input
                name="logoUrl"
                value={form.logoUrl}
                onChange={handleAirlineChange}
                placeholder="Logo URL"
                required
                style={{ width: "100%", marginBottom: 8 }}
              />
              <button type="submit" disabled={loading}>
                Add
              </button>
            </form>
            <h3>Airlines</h3>
            <table style={{ width: "100%", marginTop: 16 }}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Code</th>
                  <th>Logo</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {airlines.map((a) => (
                  <tr key={a.id}>
                    <td>{a.name}</td>
                    <td>{a.code}</td>
                    <td>
                      {a.logoUrl && (
                        <img
                          src={a.logoUrl}
                          alt={a.name}
                          style={{ width: 40 }}
                        />
                      )}
                    </td>
                    <td>
                      <button
                        onClick={() => handleAirlineDelete(a.id)}
                        style={{ color: "red" }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
        {section === "operators" && (
          <>
            <form onSubmit={handleOpSubmit} style={{ maxWidth: 400 }}>
              <h3>Add Operator</h3>
              <input
                name="name"
                value={opForm.name}
                onChange={handleOpChange}
                placeholder="Name"
                required
                style={{ width: "100%", marginBottom: 8 }}
              />
              <input
                name="email"
                value={opForm.email}
                onChange={handleOpChange}
                placeholder="Email"
                required
                style={{ width: "100%", marginBottom: 8 }}
              />
              <input
                name="password"
                type="password"
                value={opForm.password}
                onChange={handleOpChange}
                placeholder="Password"
                required
                style={{ width: "100%", marginBottom: 8 }}
              />
              <select
                name="airlineId"
                value={opForm.airlineId}
                onChange={handleOpChange}
                required
                style={{ width: "100%", marginBottom: 8 }}
              >
                <option value="" disabled>
                  Select Airline
                </option>
                {airlines.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.code})
                  </option>
                ))}
              </select>
              <button type="submit" disabled={loading}>
                Add
              </button>
            </form>
            <h3>Operators</h3>
            <table style={{ width: "100%", marginTop: 16 }}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Airline</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {operators.map((o) => (
                  <tr key={o.id}>
                    <td>{o.name}</td>
                    <td>{o.email}</td>
                    <td>{o.airline?.name || "-"}</td>
                    <td>
                      <button
                        onClick={() => handleOpDelete(o.id)}
                        style={{ color: "red" }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
        {msg && (
          <div
            style={{
              color: msg.includes("created") ? "green" : "red",
              marginTop: 8,
            }}
          >
            {msg}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
