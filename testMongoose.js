const mongoose = require('mongoose');

// Подключаемся к нужной базе
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

// Создаём схему
const bookSchema = new mongoose.Schema({
    title: String,
    author: String
});

// Добавляем метод к схеме (аналог meow, но для книги)
bookSchema.methods.describe = function() {
    console.log(`${this.title} — книга автора ${this.author}. Добавлена в библиотеку! 📖`);
};

// Создаём модель на основе схемы
const Book = mongoose.model('Book', bookSchema);

// Создаём новую книгу
const newBook = new Book({
    title: 'Алхимик',
    author: 'Пауло Коэльо'
});

// Сохраняем и после сохранения вызываем наш метод
newBook.save().then(() => {
    newBook.describe();
});