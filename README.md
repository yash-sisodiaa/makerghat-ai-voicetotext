# Voice-to-Text Transcriber (MakerGhat Assignment)

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)

A full-stack web application that allows users to upload audio files and transcribes them into text using the AssemblyAI API. The app also saves previous transcription sessions in a MongoDB database so users can view their history.

**🌐 Live Demo:** [https://makerghat-ai-voicetotext.netlify.app](https://makerghat-ai-voicetotext.netlify.app)

---

## ✨ Features
*   **Audio Upload:** Users can select and upload audio files (.mp3, .wav, etc.).
*   **AI Transcription:** Uses AssemblyAI to convert speech from the audio file into accurate text.
*   **Session History:** Automatically saves transcriptions to the database and displays recent sessions on the sidebar.
*   **Responsive UI:** Clean, modern, and fully responsive user interface built with React and Tailwind CSS.
*   **Full Stack:** Seamless communication between a Vite+React frontend and a Node.js/Express backend.

## 🛠️ Tech Stack
*   **Frontend:** React (Vite), Tailwind CSS, Axios, Lucide React (Icons)
*   **Backend:** Node.js, Express.js, Multer (for file handling)
*   **Database:** MongoDB Atlas (Mongoose)
*   **Third-Party API:** AssemblyAI API
*   **Deployment:** Netlify (Frontend), Render (Backend)

## 🚀 Running the Project Locally

Follow these steps to run both the frontend and backend on your local machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine. You will also need an [AssemblyAI API Key](https://www.assemblyai.com/) and a [MongoDB Atlas URI](https://www.mongodb.com/cloud/atlas).

### 1. Clone the repository
```bash
git clone https://github.com/yash-sisodiaa/makerghat-ai-voicetotext.git
cd makerghat-ai-voicetotext
```

### 2. Setup the Backend
Open a terminal and navigate to the backend folder:
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and add the following variables:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
ASSEMBLYAI_API_KEY=your_assemblyai_api_key
```

Start the backend server:
```bash
npm start
# The server should now be running on http://localhost:5000
```

### 3. Setup the Frontend
Open a new terminal window and navigate to the frontend folder:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
# The frontend should now be running on http://localhost:5173
```

*(Note: For local development, make sure the API calls in `frontend/src/App.jsx` point to `http://localhost:5000` instead of the live Render URL).*

## ☁️ Deployment Architecture
- **Frontend (Netlify):** Hosted directly from the `frontend/` folder in the GitHub repository.
- **Backend (Render):** Hosted from the root/`backend/` folder. The live API URL is integrated into the frontend application.
- **Database:** Hosted securely on MongoDB Atlas cloud.

## 👤 Author
**Yash Sisodia**
