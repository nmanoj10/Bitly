# Scalable URL Shortener API

A robust and secure backend service for shortening URLs, featuring user authentication, click tracking, and link management. Built with the modern Node.js ecosystem.

## 🚀 Features

- **User Authentication**: Secure Register, Login, and Logout using JWT and HTTP-only cookies.
- **URL Shortening**: Generate unique, short aliases for long URLs using `nanoid`.
- **Automatic Redirection**: Seamlessly redirect users from short codes to original destination URLs.
- **Analytics**: Built-in click tracking for every shortened URL.
- **Link Management**: Users can view their shortened URL history and delete links they no longer need.
- **Security**: 
  - Password hashing with `bcrypt`.
  - Protected routes via authentication middleware.
  - Rate limiting to prevent API abuse.
  - Input validation for URLs and user data.
- **Error Handling**: Centralized error management middleware for consistent API responses.

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js (v5)](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/) & [Bcrypt](https://github.com/kelektiv/node.bcrypt.js)
- **ID Generation**: [Nanoid](https://github.com/ai/nanoid)
- **Validation**: [Validator.js](https://github.com/validatorjs/validator.js)
- **Security**: `express-rate-limit`, `cors`, `cookie-parser`

## 🏁 Getting Started

### Prerequisites

- Node.js installed
- MongoDB (Local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   NODE_ENV=development
   ```

4. **Run the application**
   ```bash
   # For development
   npm run dev

   # For production
   npm start
   ```

## 🔌 API Endpoints

### Auth Routes
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive cookie
- `POST /api/auth/logout` - Logout user

### URL Routes
- `POST /api/url/shorten` - Create a short URL (Auth Required)
- `GET /api/url/my-urls` - Get all URLs created by the user (Auth Required)
- `DELETE /api/url/:code` - Delete a specific short URL (Auth Required)
- `GET /api/url/:code` - Redirect to the original URL (Public)

## 📁 Project Structure

```text
├── src/
│   ├── controllers/    # Request handling logic
│   ├── database/       # DB connection setup
│   ├── middleware/     # Auth & Error middlewares
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express route definitions
│   ├── services/       # Business logic layer
│   ├── utils/          # Helpers (asyncHandler, token gen)
│   └── app.js          # Express app configuration
├── server.js           # Server entry point
└── package.json
```

## 🛡️ License

Distributed under the ISC License. See `LICENSE` for more information.
