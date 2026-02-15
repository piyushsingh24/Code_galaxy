# Design - CodeGalaxy

CodeGalaxy is a MERN-stack based web application designed for interactive programming education.

## System Architecture

CodeGalaxy follows a monolithic repository structure with separate folders for frontend and backend.

### High-Level Architecture
```mermaid
graph TD
    User((User))
    Frontend[Frontend - React/Vite]
    Backend[Backend - Node/Express]
    Database[(Database - MongoDB)]
    
    User <--> Frontend
    Frontend <--> Backend
    Backend <--> Database
```

## Component Design

### Frontend (React + Vite)
- **State Management:** React Hooks (useState, useEffect) for managing local state.
- **Components:**
    - `Hero`: Introductory section.
    - `Navigation`: Main navbar.
    - `ChallengeList`: Displays available levels and tasks.
    - `CodeEditor`: Interactive environment for writing code.
    - `Visualizer`: Renders real-time animations based on code execution.
- **Styling:** Vanilla CSS and Tailwind CSS (where applicable) for modern and responsive UI.

### Backend (Node.js + Express)
- **REST APIs:**
    - `/api/auth`: Handles user registration and authentication.
    - `/api/challenges`: Manages challenge data, levels, and solutions.
    - `/api/progress`: Tracks user progress and achievement metrics.
- **Middleware:** Authentication guards, error handling, and request validation.

### Database (MongoDB)
- **Users Collection:** Stores user credentials, profiles, and sessions.
- **Challenges Collection:** Contains challenge descriptions, starter code, and test cases.
- **Progress Collection:** Records user completions and performance stats.

## Design Decisions

### Monorepo Structure
The project uses a monorepo for easier management of frontend and backend code, facilitating shared types and configurations if needed in the future.

### Visualizer Logic
The visualizer component is the core of the application. It interpretively executes or parses user code to generate a sequence of animation states that are rendered frame-by-frame to show data flow and logic execution.

### Tech Stack Rationale
- **MongoDB:** Flexible schema allows for varying challenge structures.
- **Express/Node:** Scalable and well-supported environment for building RESTful APIs.
- **React:** Component-based architecture is ideal for building a complex, interactive frontend with real-time updates.
