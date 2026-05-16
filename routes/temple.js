const routes = require('express').Router();
const temples = require('../controllers/temple.js');

routes.get('/', temples.findAll);

//create a new temple
routes.post('/', temples.create);

//find a single temple with an id
routes.get('/:temple_id', temples.findOne);


module.exports = routes;

