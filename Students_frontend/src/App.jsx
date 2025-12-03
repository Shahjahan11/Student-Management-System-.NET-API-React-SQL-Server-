import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import StudentList from "./Components/StudentList";
import AddStudent from "./Components/AddStudent";
import EditStudent from "./Components/EditStudent";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/edit/:id" element={<EditStudent />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
