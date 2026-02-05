import { useState } from "react"; //Allows us to use states to handle displaying info

export default function PromptBox () {
    //First we want to render the states we want to track
    const [prompt, setPrompt] = useState(""); //User input
    const [outfit, setOutfit] = useState(""); //AI output
    const [loading, setLoading] = useState(false); //Loading state

    //Now we want to handle actual user behavior and what it does
    const handleSubmit = async (e) => {
        e.preventDefault(); //Stops the browsers default reload behavior
        if(!prompt) return; //Do nothing if there's no prompt

        setLoading(true); //Enable the load state while we're fetching an outfit

        try {
            const res = await fetch("http://localhost:5000/api/generate-outfit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            }); //Send a POST request to the backend (port 5000) with the prompt JSONified

            const data = await res.json(); //Wait for a response then JSONify it
            setOutfit(data.outfit || "No suggestions recieved.");
            setPrompt(""); //Clears user input
        } catch (err) {
            console.error("Error fetching outfit:", err);
            setOutfit("Error fetching outfit. Try again."); //If error
        } finally {
            setLoading(false); //Disable loading as we have a response now
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto p-4 bg-white rounded-2x1 shadow-lg">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4"> 
                <textarea //The textbox the usre ineracts with
                    className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                    placeholder="What kind of outfit are we looking for today?"
                    value={prompt} //Keeps synced with state
                    onChange={(e) => setPrompt(e.target.value)} //Updates state when the user types
                    rows={3}
                />
                <button
                    type="submit" //When clicked sends to backend
                    className="bg-blue-500 text-white px-4 py-2 mx-auto rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={loading}
                >
                    {loading ? "Let me see..." : "Get Outfit Suggestion"} 
                </button>
            </form>

            {outfit && (
                <div className="mt-4">
                    <strong className="font-semibold text-gray-700 mb-2 block">Your Outfit Suggestion:</strong>
                    <p className="text-gray-800 whitespace-pre-line leading-relaxed">{outfit}</p>
                </div>
            )}
        </div>
    );
}