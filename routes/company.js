const express = require("express");
const routes = express.Router();
const companyController = require("../controllers/company");
const verifyToken = require("../jwt/verifyJWT");

routes.post(
  "/createCompany",
  verifyToken(["admin"]),
  companyController.createCompany
);
routes.get("/companies", companyController.getCompanies);

module.exports = routes;
