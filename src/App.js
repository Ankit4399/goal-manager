import React, { useState, useEffect } from "react";
import GoalForm from "./components/GoalForm";
import GoalList from "./components/GoalList";
import "./App.css";

function App() {

  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const storedGoals = JSON.parse(localStorage.getItem("goals"));
    if (storedGoals) {
      setGoals(storedGoals);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  const addGoal = (text) => {
    const newGoal = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setGoals([...goals, newGoal]);
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const toggleComplete = (id) => {
    setGoals(
      goals.map(goal =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  const updateGoal = (id, newText) => {
    setGoals(
      goals.map(goal =>
        goal.id === id ? { ...goal, text: newText } : goal
      )
    );
  };

  return (
    <div className="container">
      <h1>Goal Manager</h1>

      <GoalForm addGoal={addGoal} />

      <GoalList
        goals={goals}
        deleteGoal={deleteGoal}
        toggleComplete={toggleComplete}
        updateGoal={updateGoal}
      />

    </div>
  );
}

export default App;