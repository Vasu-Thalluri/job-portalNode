const express = require('express');
const routes = express.Router();
const postJobController = require('../controllers/postJob');

routes.post('/postJob', postJobController.postJob);
routes.get('/jobs', postJobController.getJobDetails);

module.exports = routes;