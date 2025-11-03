import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext";

const Result = () => {
  const { score, questions, resetQuiz } = useContext(QuizContext);

  const handleRestart = () => {
    resetQuiz();
  };

  return (
    <div className="container result">
      <h2>🎉 Quiz Completed!</h2>
      <p>✅ Correct Answers: {score} / {questions.length}</p>
      <p>Click the button below to try again!</p>
      <button onClick={handleRestart}>Restart Quiz</button>
    </div>
  );
};

export default Result;