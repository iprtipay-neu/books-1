const express = require('express');
const fs = require('fs');
const app = express();
const port = process.env.PORT || 3000;


app.use(express.json());


function readBooks() {
  try {
    return JSON.parse(fs.readFileSync('books.json', 'utf8'));
  } catch (e) {
    return [];
  }
}


function saveBooks(books) {
  fs.writeFileSync('books.json', JSON.stringify(books, null, 2));
}


/*
  CREATE - add a book
  Accepts any body and saves it. Generates a simple numeric id.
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
  No validation: returns whatever matches or null if none.
*/
app.get('/api/v1/books/:id', (req, res) => {
  const id = req.params.id;
  const books = readBooks();
  const book = books.find(b => String(b.id) === id) || null;
  res.status(201).json(book);
});




app.listen(port, () => {
  console.log(`Books API running on http://localhost:${port}`);
});
