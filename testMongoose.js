const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

var Book = require('./models/book');

var book = new Book({
    title: 'Алхимик',
    author: 'Пауло Коэльо'
});

book.save(); 