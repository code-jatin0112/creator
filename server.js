// server.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');

const app = express();

// 🔥 Debug middleware (important for you right now)
app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

// middleware to read JSON
app.use(express.json());

// connect database
connectDB();

// routes
app.use('/api/users', userRoutes);

// test route
// testing the routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

// start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});