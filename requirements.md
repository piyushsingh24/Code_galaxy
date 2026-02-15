# Requirements - CodeGalaxy

CodeGalaxy is a gamified and visual platform designed to help beginners learn programming by visualizing code execution in real-time.

## Functional Requirements

### 1. User Authentication
- Users should be able to sign up, log in, and log out.
- Secure password hashing and session management (JWT/Cookies).

### 2. Gamified Learning Path
- Challenges organized into levels and categories (e.g., Loops, Data Structures, Algorithms).
- Progress tracking for each user, including completed challenges and performance metrics.

### 3. Interactive Code Visualization
- Support for multiple languages: Java, Python, and JavaScript.
- Real-time step-by-step animation of code execution.
- Visual representation of concepts like loops, nodes, pointers, and data structures.

### 4. Code Playground
- Web-based code editor for practicing and solving challenges.
- Ability to run code and see immediate visual feedback.

### 5. Progress Dashboard
- User profile showing learning growth, achievements, and statistics.

## Non-Functional Requirements

### 1. Performance
- Real-time animations should be smooth and performant.
- API response times should be minimal for a seamless user experience.

### 2. Usability
- Beginner-friendly UI with intuitive navigation.
- Responsive design for various screen sizes (Mobile, Tablet, Desktop).

### 3. Scalability
- System architecture should support an increasing number of users and challenges.

### 4. Reliability
- Secure handling of user data and code execution.
- Consistent behavior across different browsers and platforms.

## Tech Stack
- **Frontend:** React.js (Vite), HTML, CSS, JavaScript.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB.
- **API:** RESTful APIs.
