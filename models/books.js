const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },  
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author',
        required: true
    },
    description: {
        type: String
    },
    pageCount: {
        type: Number,
        required: true
    },
    coverImage: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    },
    publishedDate: {
        type: Date,
        required: true
    }
});
module.exports = mongoose.model('Book', bookSchema);