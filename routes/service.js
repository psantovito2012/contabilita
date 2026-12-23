const error = require('../Middleware/error');
const express=require('express');
const router=express.Router();
const mysql = require('mysql2')
const db = require('../db/conn_cfg');

console.log('Sono nei servizi')

router.get('/categoria', (req,res) => {
	const mysql = require('mysql2')
	const conn = mysql.createConnection( db.credenziali);
	conn.query('SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP',(err,result)=>{
		data = {
			rows : {},
			cats : result,
			cat_sel : null
		}
		return res.json(result);
	});
});

router.get('/categoria/:IdCat', (req,res) => {
	const mysql = require('mysql2')
	const conn = mysql.createConnection( db.credenziali);
///	conn.query('SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, \
///				abs(SUM(imp_u)) AS uscite \
///				FROM movimenti  where moneymap= (select moneymap from categorie where id_cat="' + req.params.IdCat + '")	GROUP BY YEAR(DT_DATE),QUARTER(dt_date) ORDER BY YEAR(DT_DATE), QUARTER(dt_date)',(err,result)=>{
///		data = {
///			rows : {},
///			cats : result,
///			cat_sel : null
///		}
///		return res.json(result);
///	});  prima di tibi cloud
	conn.query('SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, \
				abs(SUM(imp_u)) AS uscite \
				FROM movimenti  where moneymap= (select moneymap from categorie where id_cat="' + req.params.IdCat + '")	GROUP BY trimestre ORDER BY trimestre',(err,result)=>{
		data = {
			rows : {},
			cats : result,
			cat_sel : null
		}
		return res.json(result);
	});
});

router.post('/categoria', async (req,res) => {
	const mysql = require('mysql2')
	const {combocat} = req.body;
	const conn = mysql.createConnection( db.credenziali);
	/// ricarico prima il filtro CATEGORIA
	conn.query('SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP',(err,result_cat)=>{

		/// calcolo la STATISTICA PER CATEGORIA
///		let qSelect='SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, \
///				CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_u)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_u)),2),".",-1)) AS uscite \
///				FROM movimenti  where moneymap= "' + combocat + '"	GROUP BY YEAR(DT_DATE),QUARTER(dt_date) ORDER BY YEAR(DT_DATE), QUARTER(dt_date)'; prima di tibicloud

		let qSelect='SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, \
				CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_u)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_u)),2),".",-1)) AS uscite \
				FROM movimenti  where moneymap= "' + combocat + '"	GROUP BY trimestre ORDER BY trimestre';

		console.log('STAT x categoria !! ' + qSelect)
		conn.query(qSelect, async (err,result)=>{
			data = {
				rows : result,
				cats : result_cat,
				cat_sel : combocat
			}
			// Send data to view
			res.render('statCat',data);
		});
	});
});

router.get('/totali', (req,res) => {
	const mysql = require('mysql2')
	const conn = mysql.createConnection( db.credenziali);
///	conn.query('SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, \
///				abs(SUM(imp_u)) AS uscite, abs(SUM(imp_e)) AS entrate \
///				FROM movimenti GROUP BY YEAR(DT_DATE),QUARTER(dt_date) ORDER BY YEAR(DT_DATE), QUARTER(dt_date)',(err,result)=>{
	conn.query('SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, \
				abs(SUM(imp_u)) AS uscite, abs(SUM(imp_e)) AS entrate \
				FROM movimenti GROUP BY trimestre ORDER BY trimestre',(err,result)=>{
		data = {
			rows : {},
			cats : result,
			cat_sel : null
		}
		return res.json(result);
	});
});

router.get('/andamento', (req,res) => {
	const mysql = require('mysql2')
	const conn = mysql.createConnection( db.credenziali);
	conn.query('SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, abs(SUM(importo)) AS importo  \
				FROM riepilogo GROUP BY trimestre ORDER BY trimestre',(err,result)=>{
		data = {
			rows : {},
			cats : result,
			cat_sel : null
		}
		return res.json(result);
	});
});

module.exports = router;

