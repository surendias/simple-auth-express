const authRoutes = require('./routes/authRoutes');
const requireAuth = require('./middleware/requireAuth');

module.exports = {
  authRoutes,
  requireAuth,
};
