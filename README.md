# AI-Powered Candidate Shortlisting System

A modern, production-ready full-stack web application designed for recruiters to manage candidates and utilize AI for intelligent shortlisting and interview question generation.

## 🌟 Features

- **Candidate Management**: Add, view, search, and filter candidates.
- **Job Matching**: Rule-based candidate matching using skill overlap percentage and experience validation.
- **AI Shortlisting**: Uses OpenRouter API (`openai/gpt-5.2` / `gpt-4o-mini`) to semantically analyze candidate profiles against job descriptions and requirements.
- **AI Interview Questions**: Automatically generate customized technical, project-based, and scenario-based questions for any candidate.
- **Dashboard Analytics**: Beautiful charts (Recharts) showing candidate statistics.
- **Saved Candidates**: Bookmark functionality to save shortlisted talent.
- **Premium UI**: Glassmorphism, animations, dark mode theme built with Tailwind CSS and React Router.

## 🚀 Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS
- Axios
- Recharts (for Dashboard Analytics)
- React Router DOM
- Lucide React (for Icons)

**Backend:**
- Node.js
- Express.js
- MongoDB & Mongoose
- OpenRouter API (AI Integration)
- Cors, Dotenv

## 📦 Setup & Installation

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or MongoDB Atlas URI
- OpenRouter API Key

### 1. Clone & Setup Backend
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file based on .env.example
cp .env.example .env

# Configure your .env:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/ai_shortlisting
# OPENROUTER_API_KEY=your_actual_key_here

# Start the server
npm run dev
```

### 2. Setup Frontend
```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React app
npm run dev
```

## 🌐 API Documentation

### Candidates
- `POST /api/candidates` - Add a new candidate
- `GET /api/candidates` - Get all candidates
- `PUT /api/candidates/:id` - Update a candidate
- `DELETE /api/candidates/:id` - Delete a candidate

### Matching & Shortlisting
- `POST /api/match` - Basic skill & experience matching algorithm
- `POST /api/ai/shortlist` - Advanced AI-powered semantic matching
- `POST /api/ai/questions` - Generate AI interview questions

### Saved Candidates
- `POST /api/save/:id` - Toggle candidate save status
- `GET /api/saved` - Get all saved candidates

## 🔮 Future Improvements
- Candidate Portal: Allow candidates to apply and update their profiles.
- Resume Parsing: Upload PDF resumes and auto-extract skills/experience using AI.
- Authentication: Recruiter login using JWT.
- Email Integration: Send interview invites directly from the dashboard.
