import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import PollApp from "./PollApp";

function App() {
  return (
    <div className="app-bg d-flex justify-content-center align-items-center min-vh-100">
      <div className="glass-card p-4 shadow-lg w-100" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-4 text-light">🗳️ E-Voting & Opinion Polls</h2>
        <PollApp />
      </div>
    </div>
  );
}

export default App;
