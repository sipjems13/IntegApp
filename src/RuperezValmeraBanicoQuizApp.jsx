import React, { useState } from "react";
// import RuperezValmeraBanicoQuizMaker from "./Ruperez-Valmera-BanicoQuizMaker"; 
// import RuperezValmeraBanicoQuizTaker from "./Ruperez-Valmera-BanicoQuizTaker"; 
import "./styles.css";
 
export default function QuizApp() {
  const [view, setView] = useState("maker");
  const [answers, setAnswers] = useState([]);
  //the static
  const questions = [
    {
      text: "pick a letter a?",
      options: ["a", "b", "c", "d"],
      correct: 1, 
    },
    {
      text: "pick a letter b?",
      options: ["a", "b", "c", "d"],
      correct: 1,
    },
    {
      text: "pick a letter c?",
      options: ["a", "b", "c", "d"],
      correct: 1,
    },

  ];
 
  const handleSubmitAnswers = (userAnswers) => {
    setAnswers(userAnswers);
    setView("summary");
  };
 
  const score = answers.reduce(
    (sum, ans, i) => sum + (ans === questions[i]?.correct ? 1 : 0),
    0
  );
 
  const accuracy =
    questions.length > 0 ? ((score / questions.length) * 100).toFixed(2) : 0;
 
  return (
<div className="app-container">
<h1 className="app-title">Collaborative Quiz Platform</h1>
<div className="nav-bar">
<button onClick={() => setView("maker")} className="nav-btn">
          Create Quiz
</button>
<button
          onClick={() => setView("taker")}
          disabled={questions.length === 0}
          className="nav-btn"
>
          Take Quiz
</button>
<button
          onClick={() => setView("summary")}
          disabled={answers.length === 0}
          className="nav-btn"
>
          View Stats
</button>
</div>
 
      {view === "taker" && questions.length > 0 && (
<div className="quiz-container">
<h2 className="section-title">Take the Quiz</h2>
          {questions.map((q, i) => (
<div key={i} className="question-item">
<p>{q.text}</p>
              {q.options.map((option, index) => (
<label key={index}>
<input
                    type="radio"
                    name={`question${i}`}
                    value={index}
                    onChange={(e) => {
                      const newAnswers = [...answers];
                      newAnswers[i] = parseInt(e.target.value);
                      setAnswers(newAnswers);
                    }}
                  />
                  {option}
</label>
              ))}
</div>
          ))}
<button
            onClick={() => handleSubmitAnswers(answers)}
            disabled={answers.length !== questions.length}
>
            Submit Answers
</button>
</div>
      )}
 
      {view === "summary" && (
<div className="quiz-container">
<h2 className="section-title">Quiz Summary</h2>
<p>
            Score: {score} / {questions.length}
</p>
<p>Accuracy: {accuracy}%</p>
<div className="summary">
            {questions.map((q, i) => (
<div key={i} className="summary-item">
<p>
<strong>{q.text}</strong>
</p>
<p>
                  Your answer: {q.options[answers[i]] || "No answer"}
</p>
<p>Correct answer: {q.options[q.correct]}</p>
</div>
            ))}
</div>
</div>
      )}
</div>
  );
}