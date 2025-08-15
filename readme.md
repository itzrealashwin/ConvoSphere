# **ConvoSphere** 🌿

*"Where every conversation brews a new idea."*

Chai Baat is a modern, interactive chat web application that blends real-time-like messaging with AI-powered assistance. Users can engage with multiple AI personas, each offering a unique style and tone for a fun, personalized chat experience.

---

## ✨ Features

* **Responsive Chat UI** – Clean, intuitive interface optimized for desktop and mobile.
* **AI Personas** – Interact with multiple AI personalities, each with its own style and tone.
* **Casual & Relatable Language** – Designed to communicate naturally in Hindi and English.
* **Real-time Experience** – Smooth scrolling, instant replies, and typing indicators for a live chat feel.
* **Modern Design** – Built using a contemporary tech stack with glassmorphism and gradient accents.

---

## 💻 Tech Stack

### Frontend

* **React** – Component-based UI library.
* **Vite** – Lightning-fast build tool for modern web development.
* **TypeScript** – Strongly typed superset of JavaScript.
* **Tailwind CSS** – Utility-first framework for responsive and modern styling.
* **Shadcn/UI** – Reusable UI components.
* **Axios** – For API requests to backend services.

### Backend

* **Node.js & Express** – Scalable, fast backend framework.
* **OpenAI / Gemini API** – AI-powered conversational engine.
* **CORS** – Cross-origin resource sharing support.
* **dotenv** – Manage environment variables securely.

---

## 🚀 Getting Started

### Prerequisites

* Node.js >= 18
* npm >= 9

### Backend Setup

1. Navigate to the `backend` folder.
2. Install dependencies:

   ```bash
   npm install
   ```
3. Create a `.env` file with your API key:

   ```env
   GEMINI_API_KEY="YOUR_API_KEY_HERE"
   ```
4. Start the backend server:

   ```bash
   npm run start
   ```

   Default: `http://localhost:3000`

### Frontend Setup

1. Navigate to the `frontend` folder.
2. Install dependencies:

   ```bash
   npm install
   ```
3. Create a `.env` file with your backend URL:

   ```env
   VITE_BACKEND_URL=http://localhost:3000
   ```
4. Start the frontend:

   ```bash
   npm run dev
   ```

   Visit: `http://localhost:5173`

---

## 📂 API Endpoints

The backend provides endpoints for AI persona interaction:

* `POST /hiteshsir` – Chat with Hitesh Choudhary persona.
* `POST /piyushsir` – Chat with Piyush Garg persona.

**Request Body:**

```json
{
  "question": "Your message here",
  "history": [
    { "role": "user", "content": "Previous user message" },
    { "role": "assistant", "content": "Previous bot reply" }
  ]
}
```

---

## 🗂 Project Structure

```
.
├── backend/
│   ├── index.js            # Main server entry
│   ├── ResponseGenerator.js # AI response handling
│   ├── persona.js           # AI persona definitions
│   └── systemPrompt.js      # System prompts for AI
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.tsx
    │   │   └── ChatInterface.tsx
    │   ├── pages/
    │   │   ├── Index.tsx
    │   │   └── NotFound.tsx
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    └── public/
```

---

## 🎨 Design Philosophy

* **Glassmorphism UI** – Frosted glass panels with subtle shadows for depth.
* **Gradient Accents** – Soft, modern gradients for headers and highlights.
* **User-centric Layout** – Easy-to-read chat bubbles, intuitive input, and smooth scrolling.

---

## 📜 License

This project is licensed under **ISC License**.
