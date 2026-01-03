const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Схема книги (соответствует твоей БД)
const bookSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  nick: {        // ← добавил nick
    type: String,
    required: true,
    unique: true
  },
  desc: {        // ← desc, а не description
    type: String
  },
  avatar: {      // ← avatar, а не cover
    type: String
  }
  // Убрал author и isbn - их нет в БД
});

// Экспортируем модель
module.exports = mongoose.model('Book', bookSchema);