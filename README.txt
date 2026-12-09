Local LLM-Based Chatbot
A local AI chatbot built using React.js, Node.js, Express.js, Ollama, and the Qwen2.5 0.5B language model.
The application allows users to chat with a locally running language model without depending on external AI APIs.
Technologies Used
•	Frontend: React.js
•	Backend: Node.js, Express.js
•	AI Inference Framework: Ollama
•	Language Model: Qwen2.5 0.5B
Features
•	Send messages and receive AI-generated responses.
•	Maintain conversation history during a session.
•	Start a new conversation.
•	Clear current conversation history.
•	Display a loading indicator while generating responses.
•	Prevent empty messages.
•	Basic error handling for model connection failures.
Prerequisites
Before running the application, install:
1.	Node.js
2.	Ollama
3.	Git (optional, for cloning the repository)
Setup Instructions
1. Clone the Repository
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
2. Download the Language Model
Make sure Ollama is installed and running.
Open a terminal and run:
ollama pull qwen2.5:0.5b
This downloads the Qwen2.5 0.5B model to your computer.
To verify the downloaded model:
ollama list
3. Set Up the Backend
Open a terminal and navigate to the backend folder:
cd backend
Install the dependencies:
npm install
Start the backend server:
npm run dev
The backend should run at:
http://localhost:55
4. Set Up the Frontend
Open another terminal and navigate to the frontend folder:
cd frontend
Install the dependencies:
npm install
Start the React development server:
npm run dev
Open the local URL displayed in your terminal, usually:
http://localhost:5173
How to Use
1.	Make sure Ollama is running and the Qwen2.5 model is downloaded.
2.	Start the backend server.
3.	Start the frontend development server.
4.	Open the frontend URL in your browser.
5.	Enter a message and click Send.
6.	The chatbot will generate a response using the local language model.

React Chat Interface
Important Notes
•	Ollama must be running before sending messages.
•	The Qwen2.5 0.5B model must be downloaded before using the chatbot.
•	The first model download requires an internet connection.
•	After installation and model download, inference runs locally.
•	Response speed depends on the computer's hardware configuration.
Author
Kawsar Ali
•	GitHub: https://github.com/mdkawsaralio
•	LinkedIn: https://linkedin.com/in/md-kawsar-ali-b33638403/

