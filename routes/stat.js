const error = require('../Middleware/error');
const express=require('express');
const router=express.Router();
const mysql = require('mysql2')
const db = require('../db/conn_cfg');

console.log('Sono in statistiche')

/// chiamate per la LISTA 2 opzioni!!!
router.get('/', async function (req,res) {
	const conn = mysql.createConnection( db.credenziali);

	let qSelect='SELECT YEAR(dt_date) as anno,QUARTER(dt_date) as trimestre, \
			CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_u)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_u)),2),".",-1)) AS uscite, \
			CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_e)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_e)),2),".",-1)) AS entrate, \
			CONCAT("€ ", REPLACE(FORMAT(abs(SUM(accantona)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(accantona)),2),".",-1)) AS accantonamento, \
			CONCAT("€ ", REPLACE(FORMAT(SUM(imp_e)+sum(imp_u),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(SUM(imp_e)+SUM(imp_u),2),".",-1)) AS saldo, \
			CONCAT("€ ", REPLACE(FORMAT(SUM(imp_e)+sum(imp_u)+SUM(accantona),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(SUM(imp_e)+SUM(imp_u)+SUM(accantona),2),".",-1)) AS netto \
			FROM movimenti \
			GROUP BY YEAR(dt_date),QUARTER(dt_date) HAVING SUM(imp_u)<-100 ORDER BY YEAR(dt_date),QUARTER(dt_date)';


	// ESTRAGGO LE RIGHE
	conn.query(qSelect, async (err,result)=>{
		data = {
			rows : result,
		}
		// Send data to view
		res.render('StatHome',data);
		console.log('FINITO STAT!! ')
	})
});

router.get('/base', async function (req,res) {
	const conn = mysql.createConnection( db.credenziali);

	let qSelect='SELECT ifnull(moneymap,"Da Definire") as cat, \
			CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_u)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_u)),2),".",-1)) AS uscite \
			FROM movimenti GROUP BY moneymap HAVING SUM(imp_u)<-100 ORDER BY moneymap';


	// ESTRAGGO LE RIGHE
	conn.query(qSelect, async (err,result)=>{
		data = {
			rows : result,
		}
		// Send data to view
		res.render('StatBase',data);
		console.log('FINITO STAT!! ')
	})
});

router.get('/categoria', async (req,res) => {
	const mysql = require('mysql2')
	const conn = mysql.createConnection( db.credenziali);
	conn.query('SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP',(err,result)=>{
		data = {
			rows : {},
			cats : result,
			cat_sel : null
		}
		res.render('statCat',data);
	});
});

router.get('/categoria/:catID', async (req,res) => {
    const combocat = req.params.catID;
	const mysql = require('mysql2')
	const conn = mysql.createConnection( db.credenziali);
	let qSelect='';
	/// ricarico prima il filtro CATEGORIA
	conn.query('SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP',(err,result_cat)=>{

		/// calcolo la STATISTICA PER CATEGORIA
///		let qSelect='SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, \
///				CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_u)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_u)),2),".",-1)) AS uscite \
///				FROM movimenti  where moneymap= "' + combocat + '"	GROUP BY YEAR(DT_DATE),QUARTER(dt_date) ORDER BY YEAR(DT_DATE), QUARTER(dt_date)';  prima di TibiCloud

		let qSelect = 'SELECT CONCAT(YEAR(dt_date), "-", QUARTER(dt_date)) AS trimestre, \
				CONCAT("€ ", REPLACE(FORMAT(ABS(SUM(imp_u)), 0), ",", "."), ",", SUBSTRING_INDEX(FORMAT(ABS(SUM(imp_u)), 2), ".", -1)) AS uscite \
				FROM movimenti WHERE moneymap = "' + combocat + '"  GROUP BY trimestre  ORDER BY trimestre';

			console.log('STAT x categoria !! ' + qSelect)
			conn.query(qSelect, async (err,result)=>{
			if (err) {
				console.error("Errore SQL:", err);
				return res.status(500).send(err.message);
					}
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


router.post('/base',async function (req,res) {
	const conn = mysql.createConnection( db.credenziali);
	const {Anno,Trimestre} = req.body;
	let qWhere='';
	let qSelect='';
	// CALCOLO LA WHERE
	if (Anno!=null && Anno!="") {
		qWhere=qWhere + ' YEAR(dt_date)="'+Anno+'"';
		if (Trimestre!=null && Trimestre!="") {
			qWhere=qWhere + ' and QUARTER(dt_date)="'+Trimestre+'"';
		}
	}
	else if (Trimestre!=null && Trimestre!="") {
		 qWhere=qWhere + ' QUARTER(dt_date)="'+Trimestre+'"';
	}

	// CALCOLO LA SELECT
	if (qWhere!=null && qWhere!="") {

		qSelect='SELECT ifnull(moneymap,"Da Definire") as cat, \
				CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_u)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_u)),2),".",-1)) AS uscite \
				FROM movimenti where ' + qWhere + ' GROUP BY moneymap HAVING SUM(imp_u)<-100 ORDER BY moneymap';
	}			
	else {
		qSelect='SELECT ifnull(moneymap,"Da Definire") as cat, \
				CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_u)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_u)),2),".",-1)) AS uscite \
				FROM movimenti GROUP BY moneymap HAVING SUM(imp_u)<-100 ORDER BY moneymap';
	}	

	// ESTRAGGO LE RIGHE
	conn.query(qSelect, async (err,result)=>{
		data = {
			rows : result,
		}
		// Send data to view
		res.render('StatBase',data);
	})
});

router.post('/categoria', async (req,res) => {
	const mysql = require('mysql2')
	const {combocat} = req.body;
	const conn = mysql.createConnection( db.credenziali);
	/// ricarico prima il filtro CATEGORIA
	conn.query('SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP',(err,result_cat)=>{

		/// calcolo la STATISTICA PER CATEGORIA
		let qSelect='SELECT concat(YEAR(DT_DATE),"-", QUARTER(dt_date)) as trimestre, \
				CONCAT("€ ", REPLACE(FORMAT(abs(SUM(imp_u)),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(abs(SUM(imp_u)),2),".",-1)) AS uscite \
				FROM movimenti  where moneymap= "' + combocat + '"	GROUP BY trimestre  ORDER BY trimestre'; ///ORDER BY YEAR(DT_DATE), QUARTER(dt_date)';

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

module.exports = router;