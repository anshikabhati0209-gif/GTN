import { useState } from "react";
import "./App.css";

export default function App() {
  const [currentSecret] = useState(() => Math.trunc(Math.random() * 20) + 1);
  const [score, setScore] = useState(20);
  const [highscore, setHighscore] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Start guessing...");
  const [secretDisplay, setSecretDisplay] = useState("?");
  const [bgColor, setBgColor] = useState("#1a1a2e");

  function checkGuess() {
    const g = Number(guess);
    if (!g) {
      setMessage("No number!");
    } else if (g === currentSecret) {
      setMessage("🎉 Correct Number!");
      setSecretDisplay(currentSecret);
      setBgColor("#2d6a4f");
      if (score > highscore) setHighscore(score);
    } else if (g > currentSecret) {
      setMessage(g < 1 || g > 20 ? "Out of range!" : "Too high! 📈");
      setScore((s) => Math.max(0, s - 1));
    } else {
      setMessage(g < 1 || g > 20 ? "Out of range!" : "Too low! 📉");
      setScore((s) => Math.max(0, s - 1));
    }
  }

  function resetGame() {
    window.location.reload();
  }

  return (
    <div style={{ backgroundColor: bgColor, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header>
        <button className="btn-again" onClick={resetGame}>Again!</button>
        <span className="range-label">(Between 1 and 20)</span>
      </header>

      <div className="title-section">Guess My Number!</div>

      <div className="divider-wrapper">
        <div className="divider-line"></div>
        <div className="secret-box">{secretDisplay}</div>
      </div>

      <div className="main-content">
        <div className="left-panel">
          <input
            className="guess-input"
            type="number"
            min="1"
            max="20"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
          />
          <button className="btn-check" onClick={checkGuess}>Check!</button>
        </div>

        <div className="right-panel">
          <div className="message">{message}</div>
          <div className="score-section">
            <div className="score-line">
              <span className="emoji">🏅</span>
              <span>Score: {score}</span>
            </div>
            <div className="score-line">
              <span className="emoji">🥇</span>
              <span>Highscore: {highscore}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}