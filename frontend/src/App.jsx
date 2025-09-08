import React from "react";
import EmailForm from "./EmailForm";
import "./App.css";
import Navbar from "./components/Navbar";
// import SubjectPage from "./components/SubjectPage";
// import {Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <EmailForm />
    </div>
  );
}

export default App;
