import React from "react";
import RoutineList from "./RoutineList";

function UserCard({ user, toggleRoutine, removeRoutine }) {
  return (
    <div className="user-card">
      <h2>{user.name}</h2>
      <RoutineList
        routines={user.routines}
        userId={user.id}
        toggleRoutine={toggleRoutine}
        removeRoutine={removeRoutine}
      />
    </div>
  );
}

export default UserCard;
