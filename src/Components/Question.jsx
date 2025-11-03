import React, { useContext, useState } from "react";
import { QuizContext } from "../context/QuizContext";

const Question = ({ data, index, total, onNext, onPrev, onSubmit }) => {
  const { userAnswers, updateAnswer } = useContext(QuizContext);
  const selectedOption = userAnswers[index];
  const [feedback, setFeedback] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleOptionClick = (option) => {
    // This function only updates the user's choice.
    updateAnswer(index, option);
    // Reset feedback when a new option is chosen
    setFeedback(null);
  };

  const handleSubmitAnswer = () => {
    // Check the answer and set feedback only after the Submit button is clicked
    if (selectedOption === data.answer) {
      setFeedback("✅ Correct!");
      setIsCorrect(true);
    } else {
      setFeedback("❌ Incorrect.");
      setIsCorrect(false);
    }
  };

  const handleNextWithCheck = () => {
    // Before moving to the next question, reset feedback and then proceed.
    setFeedback(null);
    onNext();
  };

  return (
    <div>
      <h2>{data.question}</h2>
      <ul>
        {data.options.map((option, i) => (
          <li
            key={i}
            onClick={() => handleOptionClick(option)}
            className={selectedOption === option ? "selected" : ""}
          >
            {option}
          </li>
        ))}
      </ul>

      {/* The Submit button for the current question */}
      <button onClick={handleSubmitAnswer} disabled={!selectedOption}>
        Submit Answer
      </button>

      {/* Display the feedback message after submission */}
      {feedback && (
        <p className={`feedback-message ${isCorrect ? "correct" : "incorrect"}`}>
          {feedback}
        </p>
      )}

      <div>
        {index > 0 && (
          <button onClick={onPrev} style={{ marginRight: "10px" }}>
            Prev
          </button>
        )}

        {index < total - 1 ? (
          <button onClick={handleNextWithCheck} disabled={!selectedOption || !feedback}>
            Next
          </button>
        ) : (
          <button onClick={onSubmit} disabled={!selectedOption || !feedback}>
            Submit Quiz
          </button>
        )}
      </div>

      <div className="index">
        Question {index + 1} of {total}
      </div>
    </div>
  );
};

export default Question;