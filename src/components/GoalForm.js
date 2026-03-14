import React, { useState } from "react";

function GoalForm({ addGoal }) {

  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") return;

    addGoal(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="goal-form">
      <input
        type="text"
        placeholder="Enter your goal..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button type="submit">Add Goal</button>
    </form>
  );
}

export default GoalForm;