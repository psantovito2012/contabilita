function logger(req,res,next) {
	console.log(`${req.protocol}://${req.get('host')}://${req.originalUrl} - ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`);
	next();
}

module.exports = logger;
//next è un metodo che dice "vai avanti"