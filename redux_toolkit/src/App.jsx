import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, incrementByAmount } from "./features/counterSlice";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [animate, setAnimate] = useState(false);

  // ✅ jab bhi count change hoga animation trigger hoga
  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 300); // 300ms animation
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <div className="app">
      <div className="card">
        <h1>Redux Toolkit Counter</h1>

        {/* Counter with animation */}
        <h2 className={`count ${animate ? "animate" : ""}`}>{count}</h2>

        <div className="buttons">
          <button className="btn increment" onClick={() => dispatch(increment())}>
            +1
          </button>
          <button className="btn decrement" onClick={() => dispatch(decrement())}>
            -1
          </button>
          <button
            className="btn add"
            onClick={() => dispatch(incrementByAmount(5))}
          >
            +5
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
