//import './App.css';
import './index.css';
import PromptBox from "./PromptBox"; //Imports the PromptBox React component we made
import { useState, useEffect } from 'react'; //Allows us to use states to handle the page initially loading
import { motion, AnimatePresence } from "framer-motion"; //For animations

//App code that calls on the PromptBox.jsx file to actually run the app
function App() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    //Let's add an actual loading screen and not a fake timer
    fetch("http://localhost:5000/api/health") //Calls the health endpoint in the backed index.js
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "ok") {
          setTimeout(() => {
            setReady(true); //if we got an "ok" set app to ready
          }, 4000);
        } else {
          setError("Backend not responding correctly"); //Return this if we error out
        }
      })
      .catch(() => setError("Failed to connect to backend"));
  }, []);

  //Manage our 3 states: Loading, Main UI, Error
  return (
    <div className="h-screen"> 
      <AnimatePresence mode="wait"> {/*Add a smooth transition between the states*/}
        {error ? (
          //Error screen if something goes wrong
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center h-screen"
          >
            <p className="text-lg text-red-600">{error}</p>
          </motion.div>
        ) : !ready ? (
          //Loading screen while waiting for backend to be ready
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="flex  flex-col items-center justify-center h-screen bg-gradient-to-br from-indigo-100 via-pink-50 to-blue-100"
          > 
            {/*Add in a modern, clean spinner animation*/}
            <div className="w-14 h-14 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin shadow-md"></div>

            {/*Add in some clean branding*/}
            <h1 className="mt-6 text-2xl font-bold text-gray-800 tracking-wide">
              fAbrIc
            </h1>

            {/*Loading message*/}
            <p className="text-lg text-gray-600">Opening up shop...</p> 
            
          </motion.div>
        ) : (
          //Main app UI once loading is done
          <motion.div
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="p-6"
          >
            <h1 className="text-2xl font-bold text-center mb-4">fAbrIc</h1>
            <PromptBox />
          </motion.div>
        )}
      </AnimatePresence>
      
      <footer className="w-full py-4 text-center text-gray-500 text-sm">
        <p>&copy; 2026 fAbrIc. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;