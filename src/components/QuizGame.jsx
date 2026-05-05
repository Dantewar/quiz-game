import { useEffect, useState } from "react";

export default function QuizGame() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=5&type=multiple")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data.results);
      });
  }, []);

  return (
    <div>
      <h2>Quiz</h2>
      {questions.map((q, i) => (
        <p key={i} dangerouslySetInnerHTML={{ __html: q.question }} />
      ))}
    </div>
  );
}