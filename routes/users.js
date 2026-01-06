var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

/* GET login/registration page. */
router.get('/logreg', function(req, res, next) {
  console.log('✅ МАРШРУТ /users/logreg ВЫЗВАН!');
  res.render('logreg', { title: 'Вход' });
});

/* POST login/registration page. */
router.post('/logreg', function(req, res, next) {
    var username = req.body.username;
    var password = req.body.password;
    
    console.log("✅ POST /users/logreg ВЫЗВАН!");
    console.log("Username:", username);
    console.log("Password:", password);
    
    res.send(`
        <div class="container mt-5">
            <h1>✅ Данные получены!</h1>
            <div class="alert alert-success">
                <p><strong>Логин:</strong> ${username}</p>
                <p><strong>Пароль:</strong> ${password}</p>
            </div>
            <a href="/users/logreg" class="btn btn-primary">Вернуться</a>
        </div>
    `);
});

module.exports = router;
