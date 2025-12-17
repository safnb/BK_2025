const mongoose = require('mongoose');

// Подключаемся к базе данных (изменил год на 2025, как в вашем коде)
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025')
  .then(() => console.log('Подключено к MongoDB'))
  .catch(err => console.error('Ошибка подключения:', err));

// Импортируем готовую модель Book из файла models/book.js
const Book = require('./models/book');

// Создаём новую книгу
const newBook = new Book({
  title: 'Алхимик',
  author: 'Пауло Коэльо',
  isbn: '978-5-17-080087-2',           // добавляем обязательное поле
  description: 'Философская притча о поиске своей судьбы.',
  cover: 'https://example.com/alchemist-cover.jpg'  // опционально, можно оставить пустым
});

// Сохраняем книгу в базу
newBook.save()
  .then(savedBook => {
    console.log('Книга успешно сохранена! 📚');
    console.log(savedBook);

    // Добавляем кастомное сообщение (аналог meow из примера с котами)
    console.log(`"${savedBook.title}" — книга автора ${savedBook.author}. Добавлена в библиотеку! 📖`);

    // Закрываем соединение
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Ошибка при сохранении:', err.message);
    mongoose.connection.close();
  });