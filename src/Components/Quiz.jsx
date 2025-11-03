import React, { useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import Question from "./Question";
import Result from "./Result";
import "./Question.css";

const Quiz = () => {
  const {
    currentQuestionIndex,
    questions,
    submitQuiz,
    calculateScore,
    resetQuiz,
    nextQuestion,
    prevQuestion
  } = useContext(QuizContext);

  const totalQuestions = questions.length;
  const isQuizFinished = currentQuestionIndex === totalQuestions;

  const handleSubmit = () => {
  submitQuiz();
};


  


  const handleRestart = () => {
    resetQuiz();
  };

  return (
    <div className="container">
      {isQuizFinished ? (
        <Result onRestart={handleRestart} />
      ) : (
        <Question
          data={questions[currentQuestionIndex]}
          index={currentQuestionIndex}
          total={totalQuestions}
          onNext={nextQuestion} // Passed down to the component
          onSubmit={handleSubmit} // Passed down to the component
        />
      )}
    </div>
  );
};

export default Quiz;