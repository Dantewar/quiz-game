import { useState } from "react";
import QuizGame from "./components/QuizGame";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div>
      <h1>Quiz Game</h1>

      {page === "login" && <Login setPage={setPage} />}
      {page === "register" && <Register setPage={setPage} />}
      {page === "game" && <QuizGame />}
    </div>
  );
}

export default App;