var mysql = require('mysql2/promise');
const db = require('./conn_cfg');
//LISTA DEL 1° TRIMESTRE

async function query(params) {
	const qSelect = 'update movimenti set moneymap=? where ID=?';
	const conn = await mysql.createConnection( db.credenziali);
	await conn.execute(qSelect, params );
	conn.end((err)=>{ if (err)	{console.log('Errore in chiusura!')}	else  {console.log('Chiusura connessione OK!')}})
//	return {'TRUE'};
}

module.exports = {
  query
}