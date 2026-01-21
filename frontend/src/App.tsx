import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const processSubjectsOfInterest = async () => {
    
  }

  const printToConsole = async () => {
    console.log("Printing");

    try {
      // const response = await fetch("http://localhost:3000/");
      const response = await fetch('/api/grade')
      if (!response.ok) {
        console.error("Error", response.statusText);
        throw new Error("Error " + response.statusText)
      }

      const data = await response.json();

      console.log(data.message);
    } catch (error) {
      console.error("Error", error);
    }
  };

  const fetchStudentGradeLevels = async () => {

  }

  const fetchNumStudentApps = async () => {
    console.log("Fetching number of student applications");

    try {
      const response = await fetch('/api/num-student-apps');
      if (!response.ok) {
        console.error("Error", response.statusText);
        throw new Error("Error " + response.statusText)
      }

      const data = await response.json();

      console.log(data.message);
    } catch (error) {
      console.error("Error", error);
    }
  }

  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => printToConsole()}>count is {count}</button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
        <div><button onClick={() => fetchNumStudentApps()}>Number of student applications</button></div>
        <div><button onClick={() => printToConsole()}>Run Fetch Student Grade Levels</button></div>
        <div><button onClick={() => printToConsole()}>count is {count}</button></div>
        <div><button onClick={() => printToConsole()}>count is {count}</button></div>
        <div><button onClick={() => printToConsole()}>count is {count}</button></div>
        <div><button onClick={() => printToConsole()}>count is {count}</button></div>


    </>
  );
}

export default App;
