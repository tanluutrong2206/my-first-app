import { useState } from "react";
import { APITester } from "./APITester";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";

const colors = ["#ffffff", "#ff6b6b", "#51cf66", "#339af0", "#cc5de8", "#ff922b"];

export function App() {
  const [count, setCount] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);

  const handleClick = () => {
    const nextCount = count + 1;
    if (nextCount >= 10) {
      setCount(0);
      setColorIndex((colorIndex + 1) % colors.length);
    } else {
      setCount(nextCount);
    }
  };

  return (
    <div className="app">
      <div className="logo-container">
        <img src={logo} alt="Bun Logo" className="logo bun-logo" />
        <img src={reactLogo} alt="React Logo" className="logo react-logo" />
      </div>

      <h1 style={{ color: colors[colorIndex] }}>Hello World</h1>
      <p style={{ color: colors[colorIndex], fontSize: "2rem", margin: "0.5rem 0" }}>
        {count}
      </p>
      <button onClick={handleClick} className="send-button">
        Click me
      </button>
      <p>
        Edit <code>src/App.tsx</code> and save to test HMR
      </p>
      <APITester />
    </div>
  );
}

export default App;
