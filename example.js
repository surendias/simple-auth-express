require('dotenv').config();
const express = require('express');
const { authRoutes, requireAuth } = require('./src');

const app = express();
app.use(express.json());
app.use('/auth', authRoutes);

app.get('/protected', requireAuth, (req, res) => {
  res.json({ message: `Hello ${req.user.username}` });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
