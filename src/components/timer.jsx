import { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  function start() {
    setRunning(true);
  }

  function stop() {
    setRunning(false);
  }

  function reset() {
    setRunning(false);
    setSeconds(0);
  }

  return (
    <div>
      <h1>Timer App</h1>

      <h2>{seconds} Seconds</h2>

      <button onClick={start}>Start</button>

      <button onClick={stop}>Stop</button>

      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Timer;