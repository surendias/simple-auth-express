# simple-auth-express

> 🔐 Simple plug-and-play authentication for Express apps using JWT and bcrypt.

**simple-auth-express** provides ready-to-use login, registration, and JWT-based authentication middleware to get you up and running with username/password auth in minutes.

---

## ✨ Features

- 🔑 Register and login endpoints (`/auth/register`, `/auth/login`)
- 🔐 JWT-based token authentication with `requireAuth` middleware
- 🔒 Passwords hashed securely using `bcrypt`
- ⚙️ Lightweight and easy to integrate into any Express.js app
- 🛡 In-memory user store (for demo purposes) — pluggable with your DB

---

## 📦 Installation

```bash
npm install simple-auth-express
```

---

## 🛠 Usage

### 1. Setup `.env` file

```env
JWT_SECRET=your_secret_key_here
```

---

### 2. Integrate into Express App

```js
require('dotenv').config();
const express = require('express');
const { authRoutes, requireAuth } = require('simple-auth-express');

const app = express();
app.use(express.json());

// Public Auth Routes
app.use('/auth', authRoutes);

// Protected Route Example
app.get('/protected', requireAuth, (req, res) => {
  res.json({ message: `Hello ${req.user.username}` });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
```

---

## 🔄 API Endpoints

### `POST /auth/register`

Registers a new user.

**Body:**

```json
{
  "username": "john",
  "password": "secure123"
}
```

**Responses:**

- `201 Created`: `{ "success": true }`
- `400 Bad Request`: `{ "error": "User exists" }`

---

### `POST /auth/login`

Logs in a user and returns a JWT.

**Body:**

```json
{
  "username": "john",
  "password": "secure123"
}
```

**Response:**

```json
{
  "token": "<JWT Token>"
}
```

---

### `GET /protected`

A sample protected route. Requires a valid JWT.

**Header:**

```
Authorization: Bearer <your_token>
```

**Response:**

```json
{
  "message": "Hello john"
}
```

---

## 🧪 Development Mode (Optional)

To test the module locally:

1. Clone the repo
2. Add a file called `example.js` with the following:

```js
require('dotenv').config();
const express = require('express');
const { authRoutes, requireAuth } = require('./src');

const app = express();
app.use(express.json());
app.use('/auth', authRoutes);

app.get('/protected', requireAuth, (req, res) => {
  res.json({ message: `Hello ${req.user.username}` });
});

app.listen(3000, () => console.log('Listening on port 3000'));
```

3. Run:

```bash
node example.js
```

---

## 🚧 Notes

- 🔒 This version uses an **in-memory user store** for simplicity. Replace it with a proper DB in production.
- 🧪 This package is intended for quick prototyping, learning, and extension.

---

## 📄 License

[MIT](./LICENSE)

---

## 🙋‍♂️ Author

Made with ❤️ by [Suren Dias](https://github.com/surendias)

---
