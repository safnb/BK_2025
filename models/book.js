const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Схема книги
const bookSchema = new Schema({
  title: {
    type: String,
    required: true,        // название обязательно
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  isbn: {
    type: String,
    required: true,
    unique: true,          // ISBN должен быть уникальным
    trim: true
  },
  description: {
    type: String
  },
  cover: {
    type: String           // можно хранить URL обложки
  }
});

// Экспортируем модель
module.exports = mongoose.model('Book', bookSchema);