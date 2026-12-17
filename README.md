Ollama Chatbot

A locally running AI chatbot built with React, Node.js, Express, and Ollama, powered by the Qwen3 language model.

This project explores building an AI-powered conversational application using a locally hosted Large Language Model (LLM), allowing users to interact with an AI assistant without relying on a cloud-based AI API.

Overview

Ollama Chatbot is a full-stack web application that connects a React frontend to a Node.js backend, which communicates with a locally running Ollama instance.

The application uses the qwen3:4b model to generate responses to user messages.

Tech Stack

Technology	Purpose
React	Frontend user interface
Vite	Frontend development server and build tool
Node.js	Backend runtime
Express.js	Backend API
Ollama	Local LLM runtime
Qwen3 (4B)	Language model
JavaScript	Application development

Architecture

              USER
                |
                v
       React Frontend
        (Port 5173)
                |
                | HTTP POST /chat
                v
       Express Backend
        (Port 5001)
                |
                | HTTP POST /api/chat
                v
            Ollama
        (Port 11434)
                |
                v
          Qwen3:4b
                |
                v
         AI Response

Project Structure

ollama-chatbot/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   └── App.jsx
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md

Note: The frontend structure above is abbreviated. Additional files may exist in the project.

Features

* Locally hosted AI chatbot using Ollama.
* Integration with the Qwen3 4B language model.
* React-based frontend.
* Node.js and Express backend.
* HTTP-based communication between frontend and backend.
* Local AI inference without requiring a cloud LLM API.

Getting Started

Prerequisites

Install the following:

* Node.js
* Ollama
* Git

1. Clone the repository

git clone https://github.com/arnavs00234-sudo/ollama-chatbot.git

Navigate into the project:

cd ollama-chatbot

2. Download the AI model

Pull the Qwen3 model using Ollama:

ollama pull qwen3:4b

Make sure Ollama is running. If it is not already running as a background service, start it using:

ollama serve

3. Start the backend

Open a terminal:

cd backend
npm install
node server.js

The backend should run at:

http://localhost:5001

4. Start the frontend

Open another terminal:

cd frontend
npm install
npm run dev

Vite should provide a local development URL:

http://localhost:5173

5. Use the chatbot

Open the frontend URL in your browser and start chatting with the locally running AI model.

API Reference

Chat Endpoint

POST /chat

Backend URL:

http://localhost:5001/chat

Request body:

{
  "messages": [
    {
      "role": "user",
      "content": "Explain artificial intelligence."
    }
  ]
}

Expected response:

{
  "reply": "Artificial intelligence is..."
}

The backend forwards the conversation messages to Ollama and returns the generated response.

Local Model

This project currently uses:

* Runtime: Ollama
* Model: qwen3:4b
* Ollama API: http://127.0.0.1:11434/api/chat

The model runs locally on the machine hosting the application.

Future Improvements

* [ ]	Streaming AI responses
* [ ]	Persistent chat history
* [ ]	Multiple conversations
* [ ]	Markdown rendering and code syntax highlighting
* [ ]	Dark and light themes
* [ ]	Custom system prompts
* [ ]	Document upload and Retrieval-Augmented Generation (RAG)
* [ ]	Improved error handling and loading states
* [ ]	Responsive UI improvements

Screenshots

Add screenshots of the chatbot interface here.

Suggested screenshots:

* Main chatbot interface
* Example AI conversation
* Code generation response

Important Notes

* Ollama must be installed and running on the host machine.
* The Qwen3 model must be downloaded separately.
* The frontend and backend use local development ports.
* This project is currently configured for local development.
* The application does not automatically make the locally hosted model available to other users over the internet.

Author

Arnav Singh

GitHub: @arnavs00234-sudo

⸻

If you find this project useful, consider giving the repository a star!

Repository: ollama-chatbot