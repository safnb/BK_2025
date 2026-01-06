var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
  req.session.counter = (req.session.counter || 0) + 1;
  res.render('index', { title: 'Express',  counter:req.session.counter });
});

/* GET login/registration page. */
router.get('/logreg', function(req, res, next) {
  console.log('✅ МАРШРУТ /logreg ВЫЗВАН!');
  res.render('logreg', { title: 'Вход' });
});

/* POST login/registration page. */
router.post('/logreg', function(req, res, next) {
    var username = req.body.username;
    var password = req.body.password;
    
    console.log("✅ POST /users/logreg ВЫЗВАН!");
    console.log("Username:", username);
    console.log("Password:", password);
    
    // Здесь будет проверка в БД
    // Пока просто показываем данные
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

// /* GET book: Алхимик */
// router.get('/alximik', function(req, res, next) {
//     res.render('book', {
//         title: "Алхимик",
//         picture: "/images/alximik.png",
//         desc: "В юности люди не боятся мечтать, все кажется им возможным. Но проходит время, и таинственная сила принимается им внушать, что их желания неосуществимы. Добиться воплощения Своей Судьбы — вот единственная подлинная обязанность человека... — утверждает Пауло Коэльо. "
//     });
// });

// /* GET book: Печальный кипарис */
// router.get('/kiparis', function(req, res, next) {
//     res.render('book', {
//         title: "Печальный кипарис",
//         picture: "/images/kiparis.png",
//         desc: "Все началось с того дня, когда пришло анонимное письмо. Это было только началом. А потом… Скончалась богатая пожилая дама. А вслед за этим была убита ее молоденькая воспитанница. Улики указывают на оставшуюся в живых единственную наследницу. И не только улики – обвиняемая сама сознается в преступлении. Но Эркюль Пуаро подозревает, что все не так просто."
//     });
// });

// /* GET book: Маленькие женщины */
// router.get('/women', function(req, res, next) {
//     res.render('book', {
//         title: "Маленькие женщины",
//         picture: "/images/women.png",
//         desc: "Четыре сестры ведут скромную жизнь, трудятся, учатся, развлекаются, мечтают, влюбляются. Мать помогает им вести себя нравственно и бороться с недостатками. Девочки стараются и добиваются своих целей."
//     });
// });

module.exports = router;