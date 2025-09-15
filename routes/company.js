const express = require('express');
const routes = express.Router();
const companyController = require('../controllers/company');

routes.post('/createCompany', companyController.createCompany);
routes.get('/companies', companyController.getCompanies);

module.exports = routes;