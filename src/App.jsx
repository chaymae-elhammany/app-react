import React, { useState, useEffect } from "react";
import UserList from "./components/UserList";
import AddRoutineForm from "./components/AddRoutineForm";

function App() {
  // Charger depuis localStorage ou mettre des données par défaut
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "Chaymae",
            routines: [
              { id: 101, title: "Sport", done: false },
              { id: 102, title: "Lecture", done: false },
            ],
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // Ajouter une routine
  const addRoutine = (userId, title) => {
    setUsers(users.map(user =>
      user.id === userId
        ? {
            ...user,
            routines: [...user.routines, { id: Date.now(), title, done: false }],
          }
        : user
    ));
  };

  // Supprimer une routine
  const removeRoutine = (userId, routineId) => {
    setUsers(users.map(user =>
      user.id === userId
        ? {
            ...user,
            routines: user.routines.filter(r => r.id !== routineId),
          }
        : user
    ));
  };

  // Marquer comme accompli
  const toggleRoutine = (userId, routineId) => {
    setUsers(users.map(user =>
      user.id === userId
        ? {
            ...user,
            routines: user.routines.map(r =>
              r.id === routineId ? { ...r, done: !r.done } : r
            ),
          }
        : user
    ));
  };

  return (
    <div className="app">
      <h1>Routines Quotidiennes</h1>
      <UserList
        users={users}
        toggleRoutine={toggleRoutine}
        removeRoutine={removeRoutine}
      />
      <AddRoutineForm users={users} addRoutine={addRoutine} />
    </div>
  );
}

export default App;
