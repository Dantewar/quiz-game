import { useState } from "react";

export default function Register({ setPage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (password.length < 6) {
      alert("Minst 6 tecken!");
      return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Konto skapat!");
    setPage("login");
  };

  return (
    <div>
      <h2>Registrera</h2>

      <input
        placeholder="Användarnamn"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Lösenord"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Skapa konto</button>

      <p onClick={() => setPage("login")}>Logga in</p>
    </div>
  );
}