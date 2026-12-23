var mysql = require('mysql2/promise');
const db = require('./conn_cfg');

//exports.getDateContabili = (req, res, next) => {
//	const qSelect = 'SELECT * FROM movimenti WHERE dt_date <STR_TO_DATE("31-03-2020","%d-%m-%Y") \
//				and ID= '+req.params.GetID;
//	console.log("Sto per Connettermi!")
//	var conn = mysql.createConnection( db.credenziali)
//	conn.connect( function(err) {
//	  if (err) {console.log("Errore nella connessione!" + err.message) }
//	  else {
//		console.log("Connected!")
//		conn.query(qSelect, (err, rows, fields) =>{
//			if(err){
//				console.log('Errore nella select '+qSelect)
//               res.send('Query error: ' + err.sqlMessage);
//            }else{
//                res.json(rows);
//				res.render('dettagliomovimento',{rows});
//           }
//		})	
		//chiudo la connessione//
//		conn.end((err)=>{ if (err)	{console.log('Errore in chiusura!')}	else  {console.log('Chiusura connessione OK!')}})
//	  }
//	})
//}

//////1° PARAMETRO : ID
//////2° PARAMETRO : DATA DA
//////3° PARAMETRO : DATA A
//////4° PARAMETRO : CATEGORIA MONEYMAP
//////5° PARAMETRO : quante righe
//////6° PARAMETRO : da dove partire


async function query(params) {
	let qSelect='SELECT * FROM movimenti WHERE 1=1';
	if (params[0]!=null) {
		 qSelect=qSelect + ' and id='+params[0];
	}
	if (params[1]!=null && params[1]!="") {
		 qSelect=qSelect + ' and dt_date>STR_TO_DATE("'+params[1]+'","%d/%m/%Y")';
	}
	if (params[2]!=null && params[2]!="") {
		 qSelect=qSelect + ' and dt_date<STR_TO_DATE("'+params[2]+'","%d/%m/%Y")';
	}
	if (params[3]!=null  && params[3]!="" ) {
		 qSelect=qSelect + ' and MONEYMAP="'+params[3]+'"';
	}
//	qSelect=qSelect + 'LIMIT '+ params[4] + ' OFFSET ' + params[5];
	console.log("Select dei movimenti : " + qSelect)
	const conn = await mysql.createConnection( db.credenziali)
	const [rows, ] = await conn.execute(qSelect);
	conn.end((err)=>{ if (err)	{console.log('Errore in chiusura!')}	else  {console.log('Chiusura connessione OK!')}})
	return {rows};
}

async function conta(params) {
	let qSelect='SELECT count(*) as totalCount FROM movimenti WHERE 1=1';
	if (params[0]!=null) {
		 qSelect=qSelect + ' and id='+params[0];
	}
	if (params[1]!=null && params[1]!="") {
		 qSelect=qSelect + ' and dt_date>STR_TO_DATE("'+params[1]+'","%d/%m/%Y")';
	}
	if (params[2]!=null && params[2]!="") {
		 qSelect=qSelect + ' and dt_date<STR_TO_DATE("'+params[2]+'","%d/%m/%Y")';
	}
	if (params[3]!=null  && params[3]!="" ) {
		 qSelect=qSelect + ' and MONEYMAP="'+params[3]+'"';
	}
	console.log("Select CONTA dei movimenti : " + qSelect)
	const conn = await mysql.createConnection( db.credenziali)
	const [nRighe,] = await conn.execute(qSelect);
	conn.end((err)=>{ if (err)	{console.log('Errore in chiusura!')}	else  {console.log('Chiusura connessione OK!')}})
	return {nRighe};
}

module.exports = {
  query, conta
}