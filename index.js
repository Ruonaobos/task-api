const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (later can be replaced with database)
let tasks = [];

// Test route
app.get('/', (req, res) => {
  res.send('Task Manager API is running...');
});

// ──────────────────────────────────────────────
// ROUTES (will be expanded in Step 5)
// ──────────────────────────────────────────────

// GET all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST create task
app.post('/tasks', (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== 'string' || text.trim() === '') {
    return res.status(400).json({ error: 'Valid task text is required' });
  }

  const newTask = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT update task (toggle complete or edit text)
app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const { text, completed } = req.body;

  const taskIndex = tasks.findIndex(t => t.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...(text !== undefined && { text: text.trim() }),
    ...(completed !== undefined && { completed: !!completed }),
  };

  res.json(tasks[taskIndex]);
});

// DELETE task
app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  const initialLength = tasks.length;
  tasks = tasks.filter(t => t.id !== id);

  if (tasks.length === initialLength) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.json({ message: 'Task deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});