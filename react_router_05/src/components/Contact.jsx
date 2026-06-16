import react, { } from 'react'
import { useEffect } from 'react';
import { useRef } from 'react';
import { useState } from 'react';


function Contact() {

  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const ref = useRef(null)
console.log("time",time);
console.log("isRunning",isRunning);
// console.log();

  useEffect(() => {

    if (isRunning) {
      ref.current = setInterval(() => {
        setTime((e) => (e + 10))
        console.log("time->", time);
      }, 10)

    }
    else {
      clearInterval(ref.current)
    }

    return () => clearInterval(ref.current);


  }, [isRunning])

  const handleStartPause = () => setIsRunning(!isRunning);

  function reset() {
    setIsRunning(false);
    setTime(0);

  }

  function formatTime() {
    const minutes = Math.floor((time / 60000) % 60);
    const seconds = Math.floor((time / 1000) % 60);
    const milliseconds = Math.floor((time % 1000) / 10);

    return `${minutes.toString().padStart(2, '0')}:
    ${seconds.toString().padStart(2, '0')}:
    ${milliseconds.toString().padStart(2, '0')}`;
  }

  return (
    <>
      <div>{formatTime()}</div>
      <div>
        <button onClick={handleStartPause}  > {isRunning ? "PAUSE" : "START"}</button>
        <button onClick={reset}>RESET</button>
      </div>
    </>
  );
}

export default Contact;