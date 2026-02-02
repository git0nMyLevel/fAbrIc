//import CORS library telling backend to allow comms with frontend (and all other import statements)
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

//Import the Express library - commenting out for now to debug CORS errors, turns out you can't have "import" and "require"
//const express = require('express');

dotenv.config();

const app = express();
const PORT = 5000;

//Allow CORS
app.use(cors());
// Allows server to read JSON from frontend
app.use(express.json());

//add in OpenAI API client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Simple test route - no longer needed
//app.get('/', (req, res) => {
//  res.send('Backend is running!');
//});

//test to see if OpenAI API key is loaded
//console.log("OpenAI Key Loaded:", process.env.OPENAI_API_KEY ? "Yes" : "No");

//Run a healthchceck to see if the backend is loading or erroring it
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

//generate new endpoint  for outfit suggestions
app.post("/api/generate-outfit", async (req, res) => {
  try {
    const { prompt } = req.body; //get prompt from frontend

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" }); //If they don't submit a prompt, throw an error
    }

    //Call OpenAI here
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", //light, fast and cheap model (cheaper than o4 mini)
      messages: [
        { role: "system", content: "You are a fashion assistant." }, //telling the model what role it should play
        { role: "user", content: prompt },
      ],
    });

    const outfit = completion.choices[0].message.content; //get the actual outfit recommendation from OpenAI

    res.json({ outfit }); //respond with the outfit
  } catch (error) {
    console.error ("OpenAI error:", error);
    res.status(500).json({ error: "Failed to generate outfit suggestion" }); //If for whatever reason OpenAI fails, throw error
  }
});

//Test endpoint for outfit suggestions
//app.get('/api/outfit', (req, res) => {
//    res.json({outfit: "Blue shirt with black jeans"});
//});

// Start the server on port 5000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
