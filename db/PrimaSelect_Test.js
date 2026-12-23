var mysql = require('mysql2/promise');
const db = require('./conn_cfg');
//LISTA DEL 1° TRIMESTRE
const qSelect = 'SELECT * FROM movimenti WHERE dt_date <STR_TO_DATE("31-03-2020","%d-%m-%Y")';

async function query(params) {
	const conn = await mysql.createConnection( db.credenziali)
	const [rows, ] = await conn.execute(qSelect, params);
	conn.end((err)=>{ if (err)	{console.log('Errore in chiusura!')}	else  {console.log('Chiusura connessione OK!')}})
	return {rows};
}

module.exports = {
  query
}