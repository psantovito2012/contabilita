const error = require('../Middleware/error');
const express=require('express');
const router=express.Router();
const mysql = require('mysql2')
const db = require('../db/conn_cfg');

console.log('Sono in statistiche')

/// chiamate per la LISTA 2 opzioni!!!
router.get('/', async function (req,res) {
	const conn = mysql.createConnection( db.credenziali);

///	let qSelectTrim='SELECT distinct DATE_FORMAT(dt_date,"%d/%m/%Y") as DataT from riepilogo order by dt_date'; prima di tibicloud
	let qSelectTrim='SELECT DATE_FORMAT(dt_date, "%d/%m/%Y") as DataT FROM riepilogo GROUP BY DataT ORDER BY MIN(dt_date)';


	// ESTRAGGO LE RIGHE
	conn.query(qSelectTrim, async (err,result)=>{
		data = {
			trimestri : result,
			rows: {},
			sommaT : {}
		}
		// Send data to view
		res.render('riepilogo',data);
		console.log('FINITO Riepilogo!! ')
	})
});

router.post('/',async function (req,res) {
	const conn = mysql.createConnection( db.credenziali);
///	let qSelectTrim='SELECT distinct DATE_FORMAT(dt_date,"%d/%m/%Y") as DataT from riepilogo order by dt_date'; prima di tibicloud
	let qSelectTrim='SELECT DATE_FORMAT(dt_date, "%d/%m/%Y") as DataT FROM riepilogo GROUP BY DataT ORDER BY MIN(dt_date)';


	// ESTRAGGO LE RIGHE
	conn.query(qSelectTrim, async (err,result)=>{
		const {trimestre,totale} = req.body;
		let qWhere='';
		let qSelect='';
		let qTotale='';
		// CALCOLO LA WHERE
		if (trimestre!=null && trimestre!="") {
			qWhere=' where DATE_FORMAT(dt_date,"%d/%m/%Y") ="'+trimestre+'"';
		}
		else {
			 qWhere='';
		}

		qSelect='SELECT DATE_FORMAT(dt_date,"%d/%m/%Y") as data, tipo, \
					CONCAT("€ ", REPLACE(FORMAT(importo,0),",",".") , "," , SUBSTRING_INDEX(FORMAT(importo,2),".",-1)) AS totale \
					FROM riepilogo' + qWhere + ' order by tipo,dt_date';

		console.log('FINITO Riepilogo!! ' + qWhere)
		// ESTRAGGO LE RIGHE
		conn.query(qSelect, async (err,resultR)=>{
			qTotale='SELECT CONCAT("€ ", REPLACE(FORMAT(sum(importo),0),",",".") , "," , SUBSTRING_INDEX(FORMAT(sum(importo),2),".",-1)) AS totale \
						FROM riepilogo'  + qWhere + ' group by dt_date order by dt_date';
			conn.query(qTotale, async (err,resultT)=>{
				data = {
					trimestri : result,
					rows : resultR,
					sommaT : resultT
				}
				// Send data to view
				res.render('riepilogo',data);
			})
		})
	})
});

module.exports = router;