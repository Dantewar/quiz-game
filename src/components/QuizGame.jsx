import { useEffect, useState } from "react";

export default function QuizGame() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = () => {
    fetch("https://opentdb.com/api.php?amount=5&type=multiple")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((q) => {
          const answers = [...q.incorrect_answers, q.correct_answer];
          return {
            question: q.question,
            correct: q.correct_answer,
            answers: answers.sort(() => Math.random() - 0.5),
          };
        });

        setQuestions(formatted);
        setLoading(false);
      });
  };

  const handleAnswer = (answer) => {
    if (answer === questions[current].correct) {
      setScore((prev) => prev + 1);
    }

    const next = current + 1;

    if (next < questions.length) {
      setCurrent(next);
    } else {
      setGameOver(true);
    }
  };

  const restartGame = () => {
    setCurrent(0);
    setScore(0);
    setGameOver(false);
    setLoading(true);
    fetchQuestions();
  };

  if (loading) return <p>Laddar...</p>;

  if (gameOver) {
    return (
      <div>
        <h2>Spelet är slut 🎉</h2>
        <p>Poäng: {score} / {questions.length}</p>
        <button onClick={restartGame}>Spela igen</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Fråga {current + 1}</h2>

      <p dangerouslySetInnerHTML={{ __html: questions[current].question }} />

      {questions[current].answers.map((a, i) => (
        <button key={i} onClick={() => handleAnswer(a)}>
          <span dangerouslySetInnerHTML={{ __html: a }} />
        </button>
      ))}
    </div>
  );
}