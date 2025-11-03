import React, { createContext, useState } from "react";
import questions from "../data/questions";

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState(Array(questions.length).fill(null));

  const updateAnswer = (questionIndex, answer) => {
    const newAnswers = [...userAnswers];
    newAnswers[questionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const calculateScore = () => {
    let newScore = 0;
    userAnswers.forEach((answer, index) => {
      // This is the core logic
      if (answer === questions[index].answer) {
        newScore++;
      }
    });
    setScore(newScore);
  };

  const nextQuestion = () => {
    setCurrentQuestionIndex(prev => prev + 1);
  };

  const prevQuestion = () => {
    setCurrentQuestionIndex(prev => prev - 1);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers(Array(questions.length).fill(null));
  };


  const submitQuiz = () => {
    calculateScore();
    setCurrentQuestionIndex(questions.length); // triggers Result view
  };


  const value = {
    currentQuestionIndex,
    score,
    userAnswers,
    questions,
    updateAnswer,
    calculateScore,
    nextQuestion,
    prevQuestion,
    resetQuiz,
    submitQuiz,
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};