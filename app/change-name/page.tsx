"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("Эмир");
  const [newName, setNewName] = useState("");

  function changeName() {
    if (newName.trim() !== "") {
      setName(newName);
      setNewName("");
    }
  }

  return (
    <main>
      <h1>Моё имя: {name}</h1>

      <input
        type="text"
        placeholder="Введите новое имя"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />

      <button onClick={changeName}>
        Изменить имя
      </button>
    </main>
  );
}    