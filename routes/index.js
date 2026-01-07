var express = require('express');
var router = express.Router();
var User = require('../models/user');

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
//   res.cookie('greeting', 'Hi!!!');
  req.session.counter = (req.session.counter || 0) + 1;
  let user = null;
  if (req.session.user_id) {
    // ВАЖНО: добавляем username в объект user!
    user = { 
      _id: req.session.user_id,
      username: req.session.username || 'Без имени'  // ← ЭТА СТРОЧКА ОБЯЗАТЕЛЬНА!
    };
  }
  res.render('index', { title: 'Express',  counter:req.session.counter,  user: user });
});

/* POST logout. */
router.post('/logout', function(req, res, next) {
    console.log('👋 POST Выход пользователя:', req.session.username);
    req.session.destroy();
    res.locals.user = null;
    res.redirect('/');
});


// router.get('/alximik', function(req, res, next) {
//     res.render('book', {
//         title: "Алхимик",
//         picture: "/images/alximik.png",
//         desc: "В юности люди не боятся мечтать, все кажется им возможным. Но проходит время, и таинственная сила принимается им внушать, что их желания неосуществимы. Добиться воплощения Своей Судьбы — вот единственная подлинная обязанность человека... — утверждает Пауло Коэльо. "
//     });
// });

// router.get('/kiparis', function(req, res, next) {
//     res.render('book', {
//         title: "Печальный кипарис",
//         picture: "/images/kiparis.png",
//         desc: "Все началось с того дня, когда пришло анонимное письмо. Это было только началом. А потом… Скончалась богатая пожилая дама. А вслед за этим была убита ее молоденькая воспитанница. Улики указывают на оставшуюся в живых единственную наследницу. И не только улики – обвиняемая сама сознается в преступлении. Но Эркюль Пуаро подозревает, что все не так просто."
//     });
// });

// router.get('/women', function(req, res, next) {
//     res.render('book', {
//         title: "Маленькие женщины",
//         picture: "/images/women.png",
//         desc: "Четыре сестры ведут скромную жизнь, трудятся, учатся, развлекаются, мечтают, влюбляются. Мать помогает им вести себя нравственно и бороться с недостатками. Девочки стараются и добиваются своих целей."
//     });
// });


module.exports = router;
