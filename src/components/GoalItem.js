import React, { useState } from "react";

function GoalItem({ goal, deleteGoal, toggleComplete, updateGoal }) {

  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(goal.text);

  const handleUpdate = () => {
    updateGoal(goal.id, newText);
    setEditing(false);
  };

  return (
    <div className="goal-item">

      {editing ? (
        <>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: goal.completed ? "line-through" : "none"
            }}
          >
            {goal.text}
          </span>

          <button onClick={() => toggleComplete(goal.id)}>
            Done
          </button>

          <button onClick={() => setEditing(true)}>
            Edit
          </button>

          <button onClick={() => deleteGoal(goal.id)}>
            Delete
          </button>
        </>
      )}

    </div>
  );
}

export default GoalItem;