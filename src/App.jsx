import React from "react";
import Quiz from "./Components/Quiz";
import { QuizProvider } from "./context/QuizContext";

const App = () => {
  return (
    <QuizProvider>
      <div className="app-wrapper">
        {/* Heading is inside the wrapper */}
        <h1 className="app-title">QUIZ APP</h1>
        {/* Quiz component also inside wrapper */}
        <Quiz />
      </div>
    </QuizProvider>
  );
};

export default App;
