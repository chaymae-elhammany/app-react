import React from "react";
import RoutineCard from "./RoutineCard";

function RoutineList({ routines, userId, toggleRoutine, removeRoutine }) {
  return (
    <ul className="routine-list">
      {routines.map(routine => (
        <RoutineCard
          key={routine.id}
          routine={routine}
          userId={userId}
          toggleRoutine={toggleRoutine}
          removeRoutine={removeRoutine}
        />
      ))}
    </ul>
  );
}

export default RoutineList;
