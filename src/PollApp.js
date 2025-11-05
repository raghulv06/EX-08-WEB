import React, { useState, useEffect } from "react";
import { FaTrash, FaVoteYea } from "react-icons/fa";

function PollApp() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState("");
  const [polls, setPolls] = useState([]);

  // Load saved polls
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("polls") || "[]");
    setPolls(stored);
  }, []);

  // Save polls
  useEffect(() => {
    localStorage.setItem("polls", JSON.stringify(polls));
  }, [polls]);

  const createPoll = () => {
    const opts = options.split(",").map(o => o.trim()).filter(o => o);
    if (!question || opts.length < 2) {
      alert("Enter a question and at least two options!");
      return;
    }
    const newPoll = {
      id: Date.now(),
      question,
      options: opts.map(o => ({ label: o, votes: 0 })),
    };
    setPolls([...polls, newPoll]);
    setQuestion("");
    setOptions("");
  };

  const vote = (pollId, index) => {
    const updated = polls.map(p =>
      p.id === pollId
        ? {
            ...p,
            options: p.options.map((opt, i) =>
              i === index ? { ...opt, votes: opt.votes + 1 } : opt
            ),
          }
        : p
    );
    setPolls(updated);
  };

  const deletePoll = id => {
    if (window.confirm("Delete this poll?")) {
      setPolls(polls.filter(p => p.id !== id));
    }
  };

  return (
    <div>
      {/* Create Poll Section */}
      <div className="card p-3 mb-4 bg-transparent border-light text-light">
        <h5>Create New Poll</h5>
        <input
          type="text"
          placeholder="Enter your question"
          className="form-control mb-2"
          value={question}
          onChange={e => setQuestion(e.target.value)}
        />
        <input
          type="text"
          placeholder="Options (comma separated)"
          className="form-control mb-2"
          value={options}
          onChange={e => setOptions(e.target.value)}
        />
        <button className="btn btn-success w-100" onClick={createPoll}>
          ➕ Create Poll
        </button>
      </div>

      {/* Polls List */}
      {polls.map(poll => (
        <div key={poll.id} className="card p-3 mb-3 bg-transparent border-light text-light">
          <div className="d-flex justify-content-between align-items-center">
            <h5>{poll.question}</h5>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => deletePoll(poll.id)}
            >
              <FaTrash /> Delete
            </button>
          </div>

          <ul className="list-group list-group-flush mt-2">
            {poll.options.map((opt, i) => (
              <li
                key={i}
                className="list-group-item d-flex justify-content-between align-items-center bg-transparent text-light border-light"
              >
                <button
                  className="btn btn-sm btn-outline-light me-2"
                  onClick={() => vote(poll.id, i)}
                >
                  <FaVoteYea /> Vote
                </button>
                <span>{opt.label}</span>
                <span className="badge bg-warning text-dark">{opt.votes}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default PollApp;
