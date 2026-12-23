var mysql = require('mysql2');
const db = require('./conn_cfg');
const qSelect = 'SELECT * FROM movimenti WHERE dt_date <STR_TO_DATE("31-03-2020","%d-%m-%Y")';

async function getDateContabili(req, res) {
	console.log("Sto per Connettermi!")
	var conn = mysql.createConnection( db.credenziali)
	conn.connect( function(err) {
	  if (err) {console.log("Errore nella connessione!" + err.message) }
	  else {
		conn.query(qSelect, (err, rows, fields) =>{
			if(err){
                res.send('Query error: ' + err.sqlMessage);
            }else{
//                res.json(rows);
				res.render('listamovimenti',{rows});
            }
		})	
		//chiudo la connessione//
		conn.end((err)=>{ if (err)	{console.log('Errore in chiusura!')}	else  {console.log('Chiusura connessione OK!')}})
	  }
	})
}

module.exports = {
  getDateContabili
}