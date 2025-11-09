const express = require('express');
const routes = express.Router();
const userController = require('../../controllers/users/user');;
//const verifyToken = require('../../jwt/verifyJWT');

routes.post('/create', userController.createUser);
routes.post('/login', userController.userLogin);
// routes.post('/verify', verifyToken(), (req, res) => {
//   res.json({ valid: true, user: req.user });
// });


module.exports = routes;