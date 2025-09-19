import React from "react";
import UserCard from "./UserCard";

function UserList({ users, toggleRoutine, removeRoutine }) {
  return (
    <div className="user-list">
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          toggleRoutine={toggleRoutine}
          removeRoutine={removeRoutine}
        />
      ))}
    </div>
  );
}

export default UserList;
