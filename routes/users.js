var express = require('express');
var router = express.Router();
var User = require('../models/user');  // ← ДОБАВЬТЕ ЭТУ СТРОКУ

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

/* GET login/registration page. */
router.get('/logreg', function(req, res, next) {
  console.log('✅ МАРШРУТ /users/logreg ВЫЗВАН!');
  
  // ДОБАВЬТЕ error: null
  res.render('logreg', { 
    title: 'Вход',
    error: null  // ← ЭТА СТРОЧКА ОБЯЗАТЕЛЬНА!
  });
});

/* POST login/registration page. */
router.post('/logreg', async function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;
  
  console.log("✅ POST /users/logreg ВЫЗВАН!");
  console.log("Username:", username);
  
  try {
    var users = await User.find({username: username});
    
    if (!users.length) {
      // Регистрация
      console.log('📝 Регистрация нового пользователя:', username);
      var user = new User({username: username, password: password});
      await user.save();
      
      req.session.user_id = user._id;
      req.session.username = user.username;  // ← СОХРАНЯЕМ username
      
      console.log('✅ Пользователь создан');
      res.redirect('/');
      
    } else {
      // Вход
      var foundUser = users[0];
      
      if(foundUser.checkPassword(password)){
        req.session.user_id = foundUser._id;
        req.session.username = foundUser.username;  // ← СОХРАНЯЕМ username
        
        console.log('✅ Успешный вход:', foundUser.username);
        res.redirect('/');
        
      } else {
        console.log('❌ Неверный пароль для:', username);
        
        // ДОБАВЬТЕ error: 'Пароль не верный'
        res.render('logreg', {
          title: 'Вход',
          error: 'Пароль не верный'  // ← ЭТА СТРОЧКА ОБЯЗАТЕЛЬНА!
        });
      }
    }
  } catch (err) {
    console.error('💥 Ошибка:', err);
    
    // Простой вывод ошибки
    res.send(`
      <div class="container mt-5">
        <div class="alert alert-danger">
          <h3>Ошибка сервера</h3>
          <p>${err.message}</p>
        </div>
        <a href="/users/logreg" class="btn btn-primary">Вернуться</a>
      </div>
    `);
  }
});

/* GET logout page. */
router.get('/logout', function(req, res, next) {
  console.log('👋 Выход пользователя:', req.session.username);
  req.session.destroy(function(err) {
    if (err) {
      console.error('❌ Ошибка при выходе:', err);
      return next(err);
    }
    res.redirect('/');
  });
});


module.exports = router;