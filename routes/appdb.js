const error = require('../Middleware/error');
const express=require('express');
const router=express.Router();
const mysql = require('mysql2')
const db = require('../db/conn_cfg');
const url = require('url');

const miaSelect = require('../db/PrimaSelect');
const miaSelectTest = require('../db/PrimaSelect_get');
const miaSelectCat = require('../db/Select_Categorie');
const miaUpdateMov = require('../db/SQL_updatemov');
const Pagination = require('../db/pagination');

///const Post = require('../models/Post');
console.log('Sto per Chiamare getDateContabili!')

/// chiamate per la LISTA 2 opzioni!!!
router.get('/', async function (req,res) {
	try {
		console.log('INIZIO a Chiamare MOVIMENTI!!')
		let list = [];
		list.result = await miaSelectTest.query([req.params.GetID,null,null,null]);
		list.result2 = await miaSelectCat.query([]);
		res.render('listamovimenti',list);
//		res.json(await  miaSelectTest.query([]));
		console.log('FINITO di Chiamare TEST!!')
	} catch (error) {
		console.error(error)
	}
});
/// chiamate per la LISTA PAGINATA!!!
router.get('/movimenti', async (req,res) => {
	const mysql = require('mysql2')
	const db = require('../db/conn_cfg');
	const conn = mysql.createConnection( db.credenziali);
	conn.query('SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP',(err,result)=>{
		data = {
			rows : {},
			pages : [],
			currentPage: null, 
			cats : result,
			queryS : req.query.cat
		}
		res.render('paginazione',data);
	});
});

router.get('/movimenti/:page', async (req,res) => {
	const conn = mysql.createConnection( db.credenziali);
	//verifico URL per vedere se ci sono parametri
	//const queryObject = url.parse(req.url, true).query

	// INIZIALIZZO la PAGINAZIONE
    const page_id = parseInt(req.params.page);
    const currentPage = page_id > 0 ? page_id : currentPage;
    pageUri = '/appdb/movimenti/';
	//IMPOSTO LA SELECT
	let qSelectConta='SELECT count(*) as totalCount, sum(imp_e) as TotalEntrate, sum(imp_u) as TotalUscite from movimenti where 1=1 ';
	let qSelect='SELECT * from movimenti where 1=1 ';
	let qWhere='';
	if (req.query.MONEYMAP!=null  && req.query.MONEYMAP!="" ) {
		if (req.query.MONEYMAP==' <Non definito>') 
			{qWhere=qWhere + ' and MONEYMAP=""';}
		else
			{qWhere=qWhere + ' and MONEYMAP="'+req.query.MONEYMAP+'"'};
	}
	if (req.query.ANNO!=null  && req.query.ANNO!="" ) {
		{qWhere=qWhere + ' and YEAR(dt_date)="'+req.query.ANNO+'"'};
	}
	if (req.query.TRIMESTRE!=null  && req.query.TRIMESTRE!="" ) {
		{qWhere=qWhere + ' and QUARTER(dt_date)="'+req.query.TRIMESTRE+'"'};
	}
	if (req.query.DESCRIZIONE!=null  && req.query.DESCRIZIONE!="" ) {
		{qWhere=qWhere + ' and des_imp like "%'+req.query.DESCRIZIONE+'%"'};
	}

    /*CONTO LE RIGHE*/
	console.log('INIZIO PAGINAZIONE!! CONTA : ' + qSelectConta+qWhere)
    conn.query(qSelectConta+qWhere,(err,result)=>{
		const perPage = 10;
		const totalCount = result[0].totalCount;
		const totalEntrate = result[0].TotalEntrate;
		const totalUscite = result[0].TotalUscite;

		// INIZIALIZZO LA CLASSE e ESTRAGGO LE RIGHE
		const Paginate = new Pagination(totalCount,currentPage,pageUri,perPage);

		qSelect = qSelect + qWhere + ' order by dt_date' + ' LIMIT '+Paginate.perPage+' OFFSET '+Paginate.offset;
		conn.query(qSelect, async (err,result)=>{

			conn.query('SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP',(err,cats)=>{
				data = {
					rows : result,
					pages : Paginate.links(),
					currentPage, 
					cats,
					queryS : url.parse(req.url,true).search,
					stat : [totalEntrate, totalUscite]
				}
				// Send data to view
				res.render('paginazione',data);
			})
		});
	});
});

/// chiamate per DETTAGLIO!!!
router.get('/dettaglioMOV/:GetID', async function (req,res) {
	const conn = mysql.createConnection( db.credenziali);
	console.log('dettaglio mov - ID : ' + req.params.GetID);
	conn.query('SELECT * FROM movimenti WHERE ID='+req.params.GetID,(err,result)=>{
		data = {
			rows : result,
			queryS : url.parse(req.url,true).search
		}
		res.render('dettagliomovimento',data);
	});
});

/// chiamate per MODIFICA COMPLETA!!!
router.get('/updatemov/:GetID', async function (req,res) {
	try {
		let list = [];
		list.result = await miaSelectTest.query([req.params.GetID,null,null,null]);
		list.result2 = await miaSelectCat.query([]);
		res.render('updatemov', list);
	} catch (error) {
		res.json({messaggio: error})
	}
});

////POST di ricerca 1° versione
router.post('/',async (req,res) => {
	const {dadada, dadaA, combocat} = req.body;
	let list = [];
	list.result = await  miaSelectTest.query([null,req.body.dadada,req.body.dadaA,req.body.combocat]);
	list.result2 = await miaSelectCat.query([]);
	res.render('listamovimenti',list);
	console.log('finito post-ricerca '+req.body.dadada+' text ' +req.body.dadaA + ' categoria ' + dadaA);
});

////POST di ricerca con Paginazione COMPLETA
router.post('/movimenti',async (req,res) => {
	const {Anno, Trimestre, combocat,Descrizione} = req.body;
	const conn = mysql.createConnection( db.credenziali)

	// INIZIALIZZO la PAGINAZIONE
    const page_id = 1;
    const currentPage = page_id;
    pageUri = '/appdb/movimenti/';

	//IMPOSTO LA SELECT
	let qSelectConta='SELECT count(*) as totalCount, sum(imp_e) as totalEntrate, sum(imp_u) as totalUscite from movimenti where 1=1 ';
	let qSelect='SELECT * from movimenti where 1=1 ';
	let qWhere='';
	let qString='?';
	if (Anno!=null && Anno!="") {
		qWhere=qWhere + ' and YEAR(dt_date)="'+Anno+'"';
		qString=qString + '&ANNO='+Anno;
	}
	if (Trimestre!=null && Trimestre!="") {
		qWhere=qWhere + ' and QUARTER(dt_date)="'+Trimestre+'"';
		qString=qString + '&TRIMESTRE='+Trimestre;
	}
	if (combocat!=null  && combocat!="" ) {
		if (combocat==' <Non definito>')
			{qWhere=qWhere + ' and MONEYMAP=""';
			qString=qString + '&MONEYMAP= <Non definito>';
			}
		else
			{qWhere=qWhere + ' and MONEYMAP="'+combocat+'"';
			qString=qString + '&MONEYMAP='+combocat;
			}
	}
	if (Descrizione!=null  && Descrizione!="" ) {
		qWhere=qWhere + ' and Des_imp like "%'+Descrizione+'%"';
		qString=qString + '&DESCRIZIONE='+Descrizione;
	}
    /*CONTO LE RIGHE*/
    conn.query(qSelectConta+qWhere,(err,result)=>{
		const perPage = 10;
		const totalCount = result[0].totalCount;
		const totalEntrate = result[0].totalEntrate;
		const totalUscite = result[0].totalUscite;

		// INIZIALIZZO LA CLASSE
		const Paginate = new Pagination(totalCount,currentPage,pageUri,perPage);

		/*FACCIO LA SELECT*/
		qSelect = qSelect + qWhere + ' order by dt_date' + ' LIMIT '+Paginate.perPage+' OFFSET '+Paginate.offset ;
		conn.query(qSelect, async (err,result)=>{

			conn.query('SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP',(err,cats)=>{
//				const cats = await miaSelectCat.query([]);
				data = {
					rows : result,
					pages : Paginate.links(),
					currentPage, 
					cats,
					queryS: qString,
					stat : [totalEntrate, totalUscite]
				}
				// Send data to view
				res.render('paginazione',data);
			})
		});
	});
});

///POST di modifica
router.post('/updatemov/:GetID',async function (req,res) {
	const {combocat,categoria} = req.body;
	const MovUP = await miaUpdateMov.query([req.body.combocat,req.params.GetID]);
	res.redirect('/appdb/dettaglioMOV/'+req.params.GetID);
	console.log('finito post-update '+req.body.combocat+' text ' +req.body.categoria + ' categoria ' + categoria);
});

module.exports = router;