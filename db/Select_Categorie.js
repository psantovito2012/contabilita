var mysql = require('mysql2/promise');
const db = require('./conn_cfg');
//LISTA DEL 1° TRIMESTRE
const qSelect = 'SELECT ID_CAT,MONEYMAP FROM CATEGORIE UNION SELECT 0," <Non definito>" FROM dual order by MONEYMAP';

async function query(params) {
	const conn = await mysql.createConnection( db.credenziali)
	const [cats, ] = await conn.execute(qSelect, params);
	conn.end((err)=>{ if (err)	{console.log('Errore in chiusura!')}	else  {console.log('Chiusura connessione OK!')}})
	return {cats};
}

module.exports = {
  query
}