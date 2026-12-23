credenziali = {
  host: 'gateway01.ap-northeast-1.prod.aws.tidbcloud.com', 
  port: 4000,
  user: '4HWmn3YX9HJgzs4.root', // Nota: su TiDB Serverless ha un prefisso
  password: 'W2btWo3gD5TMcsPu',
  database: 'test',
  ssl: {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true
  }
}

///W2btWo3gD5TMcsPu

///credenziali = {
///  host: 'localhost',
///  user: 'root',
///  password: 'miosql',
///  database: 'test123'
///}

exports.credenziali=credenziali