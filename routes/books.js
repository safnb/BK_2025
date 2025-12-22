var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с books');
});
router.get("/:nick", function(req, res, next) {
    res.send(req.params.nick);
});

module.exports = router;