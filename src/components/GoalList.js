import React from "react";
import GoalItem from "./GoalItem";

function GoalList({ goals, deleteGoal, toggleComplete, updateGoal }) {

  return (
    <div>

      {goals.length === 0 && <p>No goals yet.</p>}

      {goals.map(goal => (
        <GoalItem
          key={goal.id}
          goal={goal}
          deleteGoal={deleteGoal}
          toggleComplete={toggleComplete}
          updateGoal={updateGoal}
        />
      ))}

    </div>
  );
}

export default GoalList;