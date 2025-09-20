import React, { useState } from "react";

function App() {
  const flashcards = [
    { id: 1, question: "What is the capital of France?", answer: "Paris" },
    { id: 2, question: "What is 2 + 2?", answer: "4" },
    { id: 3, question: "What is the largest planet?", answer: "Jupiter" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const nextCard = () => {
    setShowAnswer(false);
    setCurrentIndex((currentIndex + 1) % flashcards.length);
  };

  const prevCard = () => {
    setShowAnswer(false);
    setCurrentIndex((currentIndex - 1 + flashcards.length) % flashcards.length);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Flashcard Quiz App</h2>
      <div style={{
        border: "2px solid black",
        borderRadius: "10px",
        padding: "20px",
        width: "300px",
        margin: "auto",
        backgroundColor: "#f9f9f9"
      }}>
        <h3>{flashcards[currentIndex].question}</h3>
        {showAnswer && <p><b>Answer:</b> {flashcards[currentIndex].answer}</p>}
        <button onClick={() => setShowAnswer(!showAnswer)}>
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </button>
      </div>
      <br />
      <button onClick={prevCard} style={{ marginRight: "10px" }}>Previous</button>
      <button onClick={nextCard}>Next</button>
    </div>
  );
}

export default App;
