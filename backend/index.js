

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import authRoutes from './auth.js';
import dotenv from 'dotenv';
dotenv.config({ path: '../.env' });


const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/styleshare';
mongoose.connect(mongoURI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// In-memory mock data
let posts = [];
let comments = {};
let users = [{ id: '1', username: 'demoUser' }];

// Auth routes
app.use('/api/auth', authRoutes);

// Create a post
app.post('/api/posts', (req, res) => {
  const post = { id: String(posts.length + 1), ...req.body };
  posts.push(post);
  res.status(201).json(post);
});

// Add a comment to a post
app.post('/api/posts/:id/comments', (req, res) => {
  const { id } = req.params;
  if (!comments[id]) comments[id] = [];
  comments[id].push(req.body);
  res.status(201).json({ message: 'Comment added', comment: req.body });
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (user) res.json(user);
  else res.status(404).json({ error: 'User not found' });
});

// Get posts by user ID
app.get('/api/posts', (req, res) => {
  const { userId } = req.query;
  if (userId) {
    res.json(posts.filter(post => post.userId === userId));
  } else {
    res.json(posts);
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
