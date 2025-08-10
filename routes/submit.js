var express = require('express');
var router = express.Router();


router.get('submit',function(req,res,next ) {
    console.log(req.body)
    res.send('Form submitted');
  }); 

  module.exports = router;