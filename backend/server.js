
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const pool = new Pool({
  user: 'postgres',      // Change to your DB user
  host: 'localhost',
  database: 'taskflow',  // Change to your DB name
  password: 'password',  // Change to your DB password
  port: 5432,
});

// --- ROUTES ---

// TODOS
app.get('/api/todos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM todos ORDER BY created_at DESC');
    res.json(result.rows.map(row => ({...row, completed: row.status === 'done'})));
  } catch (err) { res.status(500).send(err.message); }
});

app.post('/api/todos', async (req, res) => {
  const { id, text, priority, dueDate, tags, description, status } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO todos (id, text, priority, due_date, tags, description, status, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [id, text, priority, dueDate, tags, description, status || 'todo', Date.now()]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).send(err.message); }
});

app.put('/api/todos/:id', async (req, res) => {
  const { id } = req.params;
  const { status, text, priority } = req.body;
  try {
    const result = await pool.query(
      'UPDATE todos SET status = $1, text = $2, priority = $3 WHERE id = $4 RETURNING *',
      [status, text, priority, id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).send(err.message); }
});

app.delete('/api/todos/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM todos WHERE id = $1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).send(err.message); }
});

// GOALS
app.get('/api/goals', async (req, res) => {
  const result = await pool.query('SELECT * FROM goals');
  res.json(result.rows);
});
app.post('/api/goals', async (req, res) => {
  const { id, title, category, progress } = req.body;
  const result = await pool.query('INSERT INTO goals (id, title, category, progress) VALUES ($1, $2, $3, $4) RETURNING *', [id, title, category, progress]);
  res.json(result.rows[0]);
});
app.put('/api/goals/:id', async (req, res) => {
  const { progress } = req.body;
  const result = await pool.query('UPDATE goals SET progress = $1 WHERE id = $2 RETURNING *', [progress, req.params.id]);
  res.json(result.rows[0]);
});
app.delete('/api/goals/:id', async (req, res) => {
  await pool.query('DELETE FROM goals WHERE id = $1', [req.params.id]);
  res.json({ message: 'Deleted' });
});

// BOOKS (Reading List)
app.get('/api/books', async (req, res) => {
  const result = await pool.query('SELECT * FROM books');
  res.json(result.rows);
});
app.post('/api/books', async (req, res) => {
  const { id, title, author, status, rating, coverColor } = req.body;
  const result = await pool.query('INSERT INTO books (id, title, author, status, rating, cover_color) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *', [id, title, author, status, rating, coverColor]);
  res.json(result.rows[0]);
});
app.put('/api/books/:id', async (req, res) => {
  const { status, rating } = req.body;
  const result = await pool.query('UPDATE books SET status = $1, rating = $2 WHERE id = $3 RETURNING *', [status, rating, req.params.id]);
  res.json(result.rows[0]);
});
app.delete('/api/books/:id', async (req, res) => {
  await pool.query('DELETE FROM books WHERE id = $1', [req.params.id]);
  res.json({ message: 'Deleted' });
});

// FINANCE
app.get('/api/finance', async (req, res) => {
  const result = await pool.query('SELECT * FROM finance ORDER BY date DESC');
  res.json(result.rows);
});
app.post('/api/finance', async (req, res) => {
  const { id, description, amount, type, date } = req.body;
  const result = await pool.query('INSERT INTO finance (id, description, amount, type, date) VALUES ($1, $2, $3, $4, $5) RETURNING *', [id, description, amount, type, date]);
  res.json(result.rows[0]);
});
app.delete('/api/finance/:id', async (req, res) => {
  await pool.query('DELETE FROM finance WHERE id = $1', [req.params.id]);
  res.json({ message: 'Deleted' });
});

// HABITS
app.get('/api/habits', async (req, res) => {
  const result = await pool.query('SELECT * FROM habits');
  res.json(result.rows);
});
app.post('/api/habits', async (req, res) => {
  const { id, name } = req.body;
  const result = await pool.query('INSERT INTO habits (id, name, streak, completed_today) VALUES ($1, $2, 0, false) RETURNING *', [id, name]);
  res.json(result.rows[0]);
});
app.put('/api/habits/:id', async (req, res) => {
  const { streak, completedToday } = req.body;
  const result = await pool.query('UPDATE habits SET streak = $1, completed_today = $2 WHERE id = $3 RETURNING *', [streak, completedToday, req.params.id]);
  res.json(result.rows[0]);
});
app.delete('/api/habits/:id', async (req, res) => {
  await pool.query('DELETE FROM habits WHERE id = $1', [req.params.id]);
  res.json({ message: 'Deleted' });
});

// PAGES / WIKI
app.get('/api/pages/:id', async (req, res) => {
  const result = await pool.query('SELECT content FROM pages WHERE id = $1', [req.params.id]);
  if(result.rows.length > 0) res.json(result.rows[0]);
  else res.status(404).send('Not Found');
});
app.post('/api/pages/:id', async (req, res) => {
  const { content } = req.body;
  const { id } = req.params;
  const check = await pool.query('SELECT * FROM pages WHERE id = $1', [id]);
  if (check.rows.length > 0) {
    await pool.query('UPDATE pages SET content = $1 WHERE id = $2', [content, id]);
  } else {
    await pool.query('INSERT INTO pages (id, content) VALUES ($1, $2)', [id, content]);
  }
  res.json({ success: true });
});

// JOURNAL
app.get('/api/journal/today', async (req, res) => {
  // Simple implementation: just gets the latest entry or by date logic
  const result = await pool.query('SELECT * FROM journal ORDER BY date DESC LIMIT 1');
  res.json(result.rows[0] || {});
});
app.post('/api/journal/today', async (req, res) => {
  const { content, mood } = req.body;
  const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  
  const check = await pool.query('SELECT * FROM journal WHERE date = $1', [date]);
  if (check.rows.length > 0) {
    await pool.query('UPDATE journal SET content = $1, mood = $2 WHERE date = $3', [content, mood, date]);
  } else {
    await pool.query('INSERT INTO journal (id, content, mood, date) VALUES ($1, $2, $3, $4)', [crypto.randomUUID(), content, mood, date]);
  }
  res.json({ success: true });
});

// PROJECTS
app.get('/api/projects', async (req, res) => {
  const result = await pool.query('SELECT * FROM projects');
  res.json(result.rows);
});
app.post('/api/projects', async (req, res) => {
  const { id, name, status, dueDate } = req.body;
  const result = await pool.query('INSERT INTO projects (id, name, status, due_date) VALUES ($1, $2, $3, $4) RETURNING *', [id, name, status, dueDate]);
  res.json(result.rows[0]);
});

// CHAT (New Endpoints)
app.get('/api/chat/messages/:userId', async (req, res) => {
    // In a real app, join with users table and filter by sender/receiver
    // This is a simplified fetch all for demo purposes
    try {
        const result = await pool.query('SELECT * FROM chat_messages ORDER BY timestamp ASC');
        res.json(result.rows);
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/api/chat/messages', async (req, res) => {
    const { id, senderId, receiverId, text, timestamp, isRead } = req.body;
    try {
        // Ensure table exists: CREATE TABLE chat_messages (id TEXT, sender_id TEXT, receiver_id TEXT, text TEXT, timestamp BIGINT, is_read BOOLEAN);
        const result = await pool.query(
            'INSERT INTO chat_messages (id, sender_id, receiver_id, text, timestamp, is_read) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [id, senderId, receiverId, text, timestamp, isRead]
        );
        res.json(result.rows[0]);
    } catch (err) { res.status(500).send(err.message); }
});

// NOTIFICATIONS (TELEGRAM)
app.post('/api/notify/telegram', async (req, res) => {
    const { chatId, message } = req.body;
    // Replace with your actual Bot Token from BotFather
    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN_HERE';
    
    try {
        // Use dynamic import for node-fetch if using Node < 18, 
        // or just rely on global fetch if Node 18+
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'Markdown'
            })
        });

        const data = await response.json();
        if (data.ok) {
            res.json({ success: true });
        } else {
            console.error('Telegram API Error:', data);
            res.status(500).json({ error: 'Failed to send to Telegram' });
        }
    } catch (err) {
        console.error('Notification Error:', err);
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
