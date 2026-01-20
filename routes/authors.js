const express = require('express');
const router = express.Router();
const Author = require('../models/authors');


// Route to get all Authors
router.get('/', async (req, res) => {
    const searchOptions = {};
    if (req.query.name != null && req.query.name !== '') {
        searchOptions.name = new RegExp(req.query.name, 'i');
    }
    try {
        const authors = await Author.find(searchOptions);
        res.render('authors/index', { authors: authors, searchOptions: req.query });
    } catch (error) {
        res.redirect('/');
    }
});

 // Logic to fetch and display all authors from the database
router.get('/new', (req, res) => {
    res.render('authors/new', { author: new Author() });
});

// Logic to create a new Author
router.post('/', async (req, res) => {
    const author = new Author({
        name: req.body.name,
        email: req.body.email
    });
    try {
        const newAuthor = await author.save();
        // res.redirect(`authors/${newAuthor.id}`);
        res.redirect('authors');
    } catch {
        res.render('authors/new', { author: author, errorMessage: 'Error creating Author' });
    }
});

module.exports = router;
