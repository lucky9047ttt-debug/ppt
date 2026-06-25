import React, { useState } from "react";

export default function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [filterSubject, setFilterSubject] = useState("All");

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status,
    };

    setAssignments([...assignments, newAssignment]);

    setTitle("");
    setSubject("");
    setDueDate("");
    setStatus("Pending");
  };

  const deleteAssignment = (id) => {
    setAssignments(
      assignments.filter((item) => item.id !== id)
    );
  };

  const filteredAssignments =
    filterSubject === "All"
      ? assignments
      : assignments.filter(
          (item) => item.subject === filterSubject
        );

  const totalAssignments = assignments.length;
  const submittedCount = assignments.filter(
    (item) => item.status === "Submitted"
  ).length;
  const pendingCount = assignments.filter(
    (item) => item.status === "Pending"
  ).length;
  const lateCount = assignments.filter(
    (item) => item.status === "Late"
  ).length;

  const subjects = [
    "All",
    ...new Set(assignments.map((item) => item.subject)),
  ];

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "20px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        background: "#f4f6f9",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#333",
          marginBottom: "20px",
        }}
      >
        College Assignment Submission Tracker
      </h1>

      {/* Dashboard */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(200px,1fr))",
          gap: "15px",
        }}
      >
        <div style={{ ...cardStyle, borderTop: "5px solid blue" }}>
          <h2>{totalAssignments}</h2>
          <p>Total Assignments</p>
        </div>

        <div style={{ ...cardStyle, borderTop: "5px solid green" }}>
          <h2>{submittedCount}</h2>
          <p>Submitted</p>
        </div>

        <div style={{ ...cardStyle, borderTop: "5px solid orange" }}>
          <h2>{pendingCount}</h2>
          <p>Pending</p>
        </div>

        <div style={{ ...cardStyle, borderTop: "5px solid red" }}>
          <h2>{lateCount}</h2>
          <p>Late</p>
        </div>
      </div>

      {/* Form */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          marginTop: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={inputStyle}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={inputStyle}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={inputStyle}
        >
          <option value="Submitted">Submitted</option>
          <option value="Pending">Pending</option>
          <option value="Late">Late</option>
        </select>

        <button
          onClick={addAssignment}
          style={{
            width: "100%",
            padding: "12px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Assignment
        </button>
      </div>

      {/* Filter */}
      <div style={{ marginTop: "20px" }}>
        <label>
          <strong>Filter by Subject:</strong>
        </label>

        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          style={{
            marginLeft: "10px",
            padding: "8px",
          }}
        >
          {subjects.map((sub, index) => (
            <option key={index} value={sub}>
              {sub}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
          background: "#fff",
        }}
      >
        <thead>
          <tr style={{ background: "#007bff", color: "#fff" }}>
            <th style={tableCell}>Title</th>
            <th style={tableCell}>Subject</th>
            <th style={tableCell}>Due Date</th>
            <th style={tableCell}>Status</th>
            <th style={tableCell}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((item) => (
              <tr key={item.id}>
                <td style={tableCell}>{item.title}</td>
                <td style={tableCell}>{item.subject}</td>
                <td style={tableCell}>{item.dueDate}</td>

                <td
                  style={{
                    ...tableCell,
                    color:
                      item.status === "Submitted"
                        ? "green"
                        : item.status === "Pending"
                        ? "orange"
                        : "red",
                    fontWeight: "bold",
                  }}
                >
                  {item.status}
                </td>

                <td style={tableCell}>
                  <button
                    onClick={() =>
                      deleteAssignment(item.id)
                    }
                    style={{
                      background: "red",
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                style={{
                  textAlign: "center",
                  padding: "15px",
                }}
              >
                No Assignments Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  textAlign: "center",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};

const tableCell = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "center",
};