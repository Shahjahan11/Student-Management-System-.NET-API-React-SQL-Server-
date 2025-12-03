import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";

const EditStudent = () => {
  const [form, setForm] = useState({ name: "", age: "", class: "" });
  const navigate = useNavigate();
  const { id } = useParams();

  const loadStudent = async () => {
    const res = await api.get(`/students/${id}`);
    setForm(res.data);
  };

  useEffect(() => {
    loadStudent();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.put(`/students/${id}`, {
      name: form.name,
      age: parseInt(form.age),
      class: form.class,
    });

    navigate("/");
  };

  return (
    <div>
      <h2>Edit Student</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} required /><br />
        <input name="age" type="number" value={form.age} onChange={handleChange} required /><br />
        <input name="class" value={form.class} onChange={handleChange} required /><br />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditStudent;
