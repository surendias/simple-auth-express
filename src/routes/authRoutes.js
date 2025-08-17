const express = require('express');
const jwt = require('jsonwebtoken');
const { hashPassword, comparePasswords } = require('../utils/hashUtils');

let users = []; // In-memory for demo. Use a real DB in production.

const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const existing = users.find(u => u.username === username);
  if (existing) return res.status(400).json({ error: 'User exists' });

  const hashed = await hashPassword(password);
  users.push({ username, password: hashed });
  res.status(201).json({ success: true });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user || !(await comparePasswords(password, user.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

module.exports = router;
