const express = require('express');
const routes = express.Router();
const adminController = require('../../controllers/users/admin');

routes.post('/create', adminController.createAdmin);

module.exports = routes;  