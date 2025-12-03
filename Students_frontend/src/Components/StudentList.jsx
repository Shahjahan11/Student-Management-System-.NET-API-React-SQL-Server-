import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await api.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/students/${id}`);
    fetchStudents();
  };

  return (
    <div>
      <h2>Student List</h2>
      <Link to="/add">➕ Add Student</Link>
      <table border="1" cellPadding="10" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Age</th><th>Class</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.class}</td>
              <td>
                <Link to={`/edit/${s.id}`}>Edit</Link> |{" "}
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
