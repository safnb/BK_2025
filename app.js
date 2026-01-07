var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
mongoose.connect('mongodb://localhost/book2025');
var session = require("express-session");
var MongoStore = require('connect-mongo')(session);

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var indexBooks = require('./routes/books');


var app = express();

// view engine setup
app.engine('ejs',require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: "Books",
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
    httpOnly: true,
    secure: false
  },
  resave: true,
  saveUninitialized: true,
 store: new MongoStore({
  url: 'mongodb://localhost/book2025',  // ← прямое указание базы
  collection: 'sessions'
})
}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/test-simple', function(req, res) {
  console.log('✅ Тестовый маршрут /test-simple работает');
  res.send(`
    <h1>Express работает!</h1>
    <p>Session ID: ${req.session.id}</p>
    <p>Counter: ${req.session.counter || 0}</p>
    <a href="/">Попробовать главную</a>
  `);
});

app.use(function(req, res, next) {
  req.session.counter = req.session.counter + 1 || 1;
  next();
});

app.use(require("./middleware/createMenu.js"));
app.use(require("./middleware/createUser.js"));


app.use('/books', indexBooks);
app.use('/users', usersRouter);
app.use('/', indexRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  //res.render('error');
  res.render('error', {title:'Three Books'});
});

module.exports = app;
