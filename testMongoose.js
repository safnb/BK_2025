const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const Book = mongoose.model('Book', { 
  title: String,
  author: String 
});

const newBook = new Book({ 
  title: 'Алхимик',
  author: 'Пауло Коэльо'
});

newBook.save().then(() => console.log('Книга сохранена в библиотеке!'));