const express =  require('express');
const router = express.Router();
const Book = require('../models/books');
const Author = require('../models/authors');

// Route to get all Books
router.get('/', async(req, res) => {
    const searchOptions = {};
    if (req.query.title != null && req.query.title !== '') {
        searchOptions.title = new RegExp(req.query.title, 'i');
    }
    try {
        const books = await Book.find(searchOptions);
    res.render('books/index', { searchOptions: searchOptions, books: books })
    } catch (error) {
        console.log(error);
        res.redirect('/books');
    }   
});

// Logic to get a new Book would go here
router.get('/new', async(req, res) => {
    try {
        const authors = await Author.find({});
        const book = new Book();
        res.render('books/new', { authors: authors, book: book });
    } catch (error) {
        console.log(error);
        res.redirect('/books');
    }
});
router.post('/new', (req, res) => {
    res.send('Add a new Book')
});

module.exports = router;