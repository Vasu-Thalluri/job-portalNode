const express = require("express");
const routes = express.Router();
const postJobController = require("../controllers/postJob");
const verifyToken = require("../jwt/verifyJWT");

routes.post("/postJob", verifyToken(["admin"]), postJobController.postJob);
routes.get("/jobs", verifyToken([]), postJobController.getJobDetails);

module.exports = routes;
