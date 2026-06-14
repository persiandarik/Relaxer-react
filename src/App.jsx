import { useEffect, useState } from "react";
import "./App.css";

const totalTime = 7500;
const breatheTime = (totalTime / 5) * 2;
const holdTime = totalTime / 5;

function App() {
  const [text, setText] = useState("Breathe In!");
  const [animationClass, setAnimationClass] = useState("grow");

  useEffect(() => {
    breathAnimation();
    const interval = setInterval(() => {
      breathAnimation();
    }, totalTime);

    return () => clearInterval(interval);
  }, []);

  const breathAnimation = () => {
    setText("Breathe In!");
    setAnimationClass("grow");

    setTimeout(() => {
      setText("Hold");

      setTimeout(() => {
        setText("Breathe Out!");
        setAnimationClass("shrink");
      }, holdTime);
    }, breatheTime);
  };

  return (
    <>
      <div className="page">
        <h1 className="title">Relaxer</h1>

        <div className={`container ${animationClass}`}>
          <div className="circle"></div>

          <p className="text">{text}</p>

          <div className="pointer-container">
            <span className="pointer"></span>
          </div>

          <div className="gradient-circle"></div>
        </div>
      </div>
    </>
  );
}

export default App;
