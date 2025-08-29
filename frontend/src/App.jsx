import { useState, useEffect } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'

//Old default frontend code below, displays Vite logo and React logo, plus a counter
/*
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}
*/

//New frontend code here to test backend connection
function App() {
  const [outfit, setOutfit] = useState(null); //start as null state
  const [loading, setLoading] = useState(true); //show while fetching 
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/outfit")
      .then((res) => res.json())
      .then((data) => {
        //console.log("Fetched data:", data) //test output to see what data houses
        setOutfit(data.outfit);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch outfit.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading outfit...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Your Outfit Suggestion:</h1>
      <p className="mt-2">{outfit}</p>
    </div>
  );
}

export default App;