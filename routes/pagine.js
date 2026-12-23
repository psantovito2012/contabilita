const error = require('../Middleware/error');
const express=require('express');
const path = require('path');
const router=express.Router();

router.get('/',function(req,res){
	console.log(__dirname);
	//res.send('<h1>Esercizio del corso (modificato con nodemon!!)</h1>')
	try{
		res.sendfile(path.join(__dirname,'public','index.html'));
	} catch(error) {
		throw new Error(error);
	}
});

router.get('/Newpage',function(req,res){
	res.sendfile(path.join(__dirname,'public','NuovaPagina.html'));
});

module.exports = router;