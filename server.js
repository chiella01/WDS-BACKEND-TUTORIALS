const express = require('express');
const app = express();
const expressLayouts = require('express-ejs-layouts');
const bodyParser = require('body-parser');
const indexRouter = require('./routes/index');
const authorRouter = require('./routes/authors');
const booksRouter = require('./routes/books')
const mongoose = require('mongoose');
const  port =  process.env.PORT || 3000;
require('dotenv').config();

mongoose.connect(process.env.DATABASE_URL, { useNewUrlParser: true , useUnifiedTopology: true});
const db = mongoose.connection;
db.on('error', error => console.error(error));
db.once('open', () => console.log('Connected to Mongoose'));

app.set('view engine', 'ejs');
app.set ('views', __dirname + '/views');
app.set('layout', 'layouts/layout');
app.use(expressLayouts);
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: false }));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

app.use('/', indexRouter);
app.use('/authors', authorRouter);
app.use('/books', booksRouter)



//lDjiGRfwEownaPUh     bemnjichiella_db_user  mongodb+srv://bemnjichiella_db_user:<db_password>@cluster0.pqc6vzd.mongodb.net/