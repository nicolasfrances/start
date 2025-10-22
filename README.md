# Login Application

A complete login system with backend authentication and frontend interface.

## Features

- User authentication with session management
- Secure password hashing using bcrypt
- RESTful API endpoints
- Responsive login page design
- Protected dashboard
- Session-based authentication

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Install dependencies:
```bash
npm install
```

## Usage

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Login with demo credentials:
   - **Admin:** username: `admin`, password: `admin123`
   - **User:** username: `user`, password: `user123`

## API Endpoints

### POST /api/login
Login with username and password
```json
{
  "username": "admin",
  "password": "admin123"
}
```

### POST /api/logout
Logout and destroy session

### GET /api/auth/status
Check authentication status

### GET /api/dashboard
Protected route - requires authentication

## Project Structure

```
├── server.js           # Backend server with Express
├── package.json        # Project dependencies
├── public/
│   ├── login.html      # Login page
│   ├── dashboard.html  # Dashboard page (protected)
│   └── auth.js         # Frontend authentication logic
└── README.md           # Project documentation
```

## Security Notes

- Passwords are hashed using bcrypt
- Session secret should be changed in production
- Use HTTPS in production environment
- Current implementation uses in-memory storage (use database in production)

## Technologies Used

- **Backend:** Node.js, Express.js
- **Authentication:** express-session, bcryptjs
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
