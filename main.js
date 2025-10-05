const express = require('express');
const fs = require('fs');
const os = require('os');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Use the system's temp directory (writable on Vercel)
const BOOKS_FILE = path.join(os.tmpdir(), 'books.json');

app.use(express.json());

// Read books from file
function readBooks() {
  try {
    const data = fs.readFileSync(BOOKS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (e) {
    // File might not exist yet
    return [];
  }
}

// Save books to file
function saveBooks(books) {
  fs.writeFileSync(BOOKS_FILE, JSON.stringify(books, null, 2));
}

/*
  CREATE - add a book
  Generates a simple numeric id using Date.now().
*/
app.post('/api/v1/books', (req, res) => {
  const books = readBooks();
  const newBook = { id: Date.now(), ...req.body };
  books.push(newBook);
  saveBooks(books);
  return res.status(201).json(newBook);
});

/*
  READ - get all books
*/
app.get('/api/v1/books', (req, res) => {
  const books = readBooks();
  res.status(200).json(books);
});

/*
  READ - get single book by id
*/
app.get('/api/v1/books/:id', (req, res) => {
  const id = req.params.id;
  const books = readBooks();
  const book = books.find(b => String(b.id) === id) || null;
  res.status(200).json(book);
});

app.listen(port, () => {
  console.log(`Books API running on http://localhost:${port}`);
});
