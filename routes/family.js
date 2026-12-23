const error = require('../Middleware/error');
const express=require('express');
const router=express.Router();

const items = [{
	id:1,
	name: "piero",
	surname: "santovito"
	},
	{
		id:2,
		name: "valeria",
		surname: "palmonari"
	},
	{
		id:3,
		name: "Mattia",
		surname: "Santovito"
	},
]

/// chiamata di api json della FAMILY
router.get('/',function(req,res) {
	res.json(items);
});

router.get('/:id',function(req,res) {
	const findItem=items.find((item)=>item.id===parseInt(req.params.id));
	res.json(findItem);
});

module.exports = router;