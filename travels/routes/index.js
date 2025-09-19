var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/index', function(req, res, next) {
  res.render('index');
});

router.get('/des', function(req, res, next) {
  res.render('des');
});

router.get('/contact', function(req, res, next) {
  res.render('contact');
});
module.exports = router;
