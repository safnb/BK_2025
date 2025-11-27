var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/alximik', function(req, res, next) {
    res.send("<h1>Книга Алхимик</h1>")
});

router.get('/kiparis', function(req, res, next) {
    res.send("<h1>Книга Печальный кипарис</h1>")
});

router.get('/women', function(req, res, next) {
    res.send("<h1>Книга Маленькие женщины</h1>")
});


module.exports = router;
