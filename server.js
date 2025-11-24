const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize database
const db = new sqlite3.Database('./books.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
    // Create table if it doesn't exist
    db.run(`CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      date_read TEXT,
      rating INTEGER,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
      if (err) {
        console.error('Error creating table:', err.message);
      } else {
        console.log('Books table ready');
      }
    });
  }
});

// API Routes

// Get all books
app.get('/api/books', (req, res) => {
  db.all('SELECT * FROM books ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get single book
app.get('/api/books/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM books WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Book not found' });
      return;
    }
    res.json(row);
  });
});

// Add new book
app.post('/api/books', (req, res) => {
  const { title, author, date_read, rating, notes } = req.body;
  
  if (!title || !author) {
    res.status(400).json({ error: 'Title and author are required' });
    return;
  }

  db.run(
    'INSERT INTO books (title, author, date_read, rating, notes) VALUES (?, ?, ?, ?, ?)',
    [title, author, date_read || null, rating || null, notes || null],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.status(201).json({ id: this.lastID, title, author, date_read, rating, notes });
    }
  );
});

// Update book
app.put('/api/books/:id', (req, res) => {
  const id = req.params.id;
  const { title, author, date_read, rating, notes } = req.body;
  
  db.run(
    'UPDATE books SET title = ?, author = ?, date_read = ?, rating = ?, notes = ? WHERE id = ?',
    [title, author, date_read || null, rating || null, notes || null, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Book not found' });
        return;
      }
      res.json({ message: 'Book updated successfully' });
    }
  );
});

// Delete book
app.delete('/api/books/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM books WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Book not found' });
      return;
    }
    res.json({ message: 'Book deleted successfully' });
  });
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});







