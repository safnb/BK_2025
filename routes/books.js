var express = require('express');
var router = express.Router();
var Book = require('../models/book'); // Убрали .Book

router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с books');
});

router.get("/:nick", async function(req, res, next) {
    var books = await Book.find({nick: req.params.nick});
    console.log(books)

    if(!books.length) return next(new Error("Такой книги не найдено в базе данных"))
    var book = books[0];
    res.render('book', {
    title: book.title,
    desc: book.desc,
    picture: book.avatar,
    
   })
});

module.exports = router;