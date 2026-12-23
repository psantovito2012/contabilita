const error = require('../Middleware/error');
const express=require('express');
const router=express.Router();
const mysql = require('mysql2')
const db = require('../db/conn_cfg');

console.log('Sono in grafici')

/// chiamate per la LISTA 2 opzioni!!!
router.get('/', async function (req,res) {
		res.render('RepHome');
});

router.get('/RepTotali', async function (req,res) {
		res.render('RepTotali');
});

router.get('/RepAndamento', async function (req,res) {
		res.render('RepAndamento');
});

module.exports = router;