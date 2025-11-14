import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const plusFive = () => {
    const newValue = count + 5;
    if (newValue > 50) return;
    setCount(newValue);
  };

  const minusFive = () => {
    setCount(count - 5);
  };

  return (
    <div className="container">
      <h1 className="result">{count}</h1>
      <div className="buttons">
        <button onClick={plusFive}>+5</button>
        <button onClick={minusFive}>-5</button>
      </div>
    </div>
  );
}

export default App;
