import logo from "./logo.svg";
import "./App.css";
import ProgressBar from "./components/ProgressBar";
import { useEffect, useRef, useState } from "react";

function App() {
  const [value, setValue] = useState(0);
  const intervalRef = useRef(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setValue((prevValue) => prevValue + 1);
    }, 100);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="App">
      <span>Progress Bar</span>
      <ProgressBar value={value} onComplete={() => setSuccess(true)} />
      <span>{success ? "Completed!" : "Loading"}</span>
    </div>
  );
}

export default App;
