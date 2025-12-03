import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const [form, setForm] = useState({ name: "", age: "", class: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/students", {
      name: form.name,
      age: parseInt(form.age),
      class: form.class,
    });

    navigate("/");
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required /><br />
        <input name="age" type="number" placeholder="Age" onChange={handleChange} required /><br />
        <input name="class" placeholder="Class" onChange={handleChange} required /><br />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddStudent;
