// function About() {



//   return <h1>About Page</h1>;
// }

// 


import React, { useState, useEffect, useRef } from 'react';

const About = () => {
  // 1. State to track the elapsed time in milliseconds
  const [time, setTime] = useState(0);
  // 2. State to track whether the stopwatch is running
  const [isRunning, setIsRunning] = useState(false);

  // 3. useRef to store the interval ID so it persists across renders
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      // Start the timer: update 'time' every 10 milliseconds
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else {
      // Pause the timer: clear the interval
      clearInterval(intervalRef.current);
    }

    // Cleanup function: clears the interval when the component unmounts
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Handlers for the buttons
  const handleStartPause = () => setIsRunning(!isRunning);

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  // Helper function to format milliseconds into MM:SS:MS
  const formatTime = () => {
    console.log(time)
    const minutes = Math.floor((time / 60000) % 60);
    const seconds = Math.floor((time / 1000) % 60);
    const milliseconds = Math.floor((time % 1000) / 10);

    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>React Stopwatch</h1>
      <div style={styles.display}>{formatTime()}</div>
      <div style={styles.buttonContainer}>
        <button
          onClick={handleStartPause}
          style={{ ...styles.button, ...colors[isRunning ? 'pause' : 'start'] }}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={handleReset}
          style={{ ...styles.button, ...colors.reset }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

// Simple inline styles for a clean layout
const styles = {
  container: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', height: '100vh', backgroundColor: '#f4f4f9' },
  header: { fontSize: '2.5rem', color: '#333', marginBottom: '20px' },
  display: { fontSize: '4rem', fontWeight: 'bold', padding: '20px 40px', borderRadius: '10px', backgroundColor: '#fff', boxShadow: '0px 4px 10px rgba(0,0,0,0.1)', color: '#222', minWidth: '300px', textAlign: 'center' },
  buttonContainer: { marginTop: '30px', display: 'flex', gap: '20px' },
  button: { padding: '12px 30px', fontSize: '1.2rem', fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer', transition: 'background 0.2s', color: '#fff' }
};

const colors = {
  start: { backgroundColor: '#4CAF50' },
  pause: { backgroundColor: '#FF9800' },
  reset: { backgroundColor: '#f44336' }
};

export default About;