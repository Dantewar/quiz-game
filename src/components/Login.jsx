import { useState } from "react";

export default function Login({ setPage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const savedUser = localStorage.getItem("username");
    const savedPass = localStorage.getItem("password");

    if (username === savedUser && password === savedPass) {
      setPage("game");
    } else {
      alert("Fel användarnamn eller lösenord");
    }
  };

  return (
    <div>
      <h2>Logga in</h2>

      <input
        placeholder="Användarnamn"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Lösenord"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Logga in</button>

      <p onClick={() => setPage("register")}>Skapa konto</p>
    </div>
  );
}