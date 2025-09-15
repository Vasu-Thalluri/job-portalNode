const express = require('express');
const routes = express.Router();
const skillController = require('../controllers/skill');

routes.post('/createSkill', skillController.createSkill);

module.exports = routes;