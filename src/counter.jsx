
import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h1 className="counter-title">React useState Counter</h1>
      <h2 className="counter-value">{count}</h2>
      <div className="button-group">
        <button className="btn increment" onClick={increment}>+</button>
        <button className="btn decrement" onClick={decrement}>−</button>
        <button className="btn reset" onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;