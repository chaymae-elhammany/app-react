import React, { useState } from "react";

function AddRoutineForm({ users, addRoutine }) {
  const [title, setTitle] = useState("");
  const [selectedUser, setSelectedUser] = useState(users[0]?.id || null);

  const handleSubmit = e => {
    e.preventDefault();
    if (title.trim() && selectedUser) {
      addRoutine(selectedUser, title);
      setTitle("");
    }
  };

  return (
    <form className="add-routine-form" onSubmit={handleSubmit}>
      <select
        value={selectedUser || ""}
        onChange={e => setSelectedUser(Number(e.target.value))}
      >
        {users.map(u => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Nouvelle routine"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default AddRoutineForm;
