import React from "react";
import Dashboard from "./components/Dashboard";
import Ruta from "./components/Ruta";
import "./styles.css";

function App() {
  return (
    <div className="container">
      <h1>Logística TÍA</h1>
      <Dashboard />
      <Ruta />
    </div>
  );
}

export default App;
