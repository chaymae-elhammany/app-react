import React from "react";

function RoutineCard({ routine, userId, toggleRoutine, removeRoutine }) {
  return (
    <li className={`routine-card ${routine.done ? "done" : ""}`}>
      <span>{routine.title}</span>
      <div>
        <button onClick={() => toggleRoutine(userId, routine.id)}>
          {routine.done ? "✅" : "⬜"}
        </button>
        <button onClick={() => removeRoutine(userId, routine.id)}>❌</button>
      </div>
    </li>
  );
}

export default RoutineCard;
