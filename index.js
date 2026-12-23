require('dotenv/config');
const express=require('express');
const cors=require('cors');
const path = require('path');
const mongoose=require('mongoose');
const bodyParser = require('body-parser');

const familyRoutes = require('./routes/family');
const pageRoutes = require('./routes/pagine');
const pageDBRoutes = require('./routes/appdb');
const pageStatRoutes = require('./routes/stat');
const pageGrafRoutes = require('./routes/graf');
const pageRiepilogoRoutes = require('./routes/riepilogo');
const pageServices = require('./routes/service');

const logger = require('./Middleware/logger');
const error = require('./Middleware/error');

const app=express();
const PORT=process.env.PORT||5000;

mongoose.connect (process.env.DB_CONNECTION,()=> {
		console.log('Connessi al DB MONGO! ');
});

app.set('views', path.join(__dirname,'views'));
app.set('view engine','pug');

app.use(bodyParser.json());
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(logger);
app.use(error);

app.use('/api/family',familyRoutes);
app.use('/',pageRoutes);
app.use('/appdb',pageDBRoutes);
app.use('/statistiche',pageStatRoutes);
app.use('/riepilogo',pageRiepilogoRoutes);
app.use('/grafici',pageGrafRoutes);
app.use('/service',pageServices);
app.use(express.static(__dirname + '/routes/public'))


app.listen(PORT, ()=>{
	console.log("server sta ascoltando sulla porta 5000!!")
})