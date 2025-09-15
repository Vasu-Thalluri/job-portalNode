const express = require('express');
const router = express.Router();
const userController = require('../controllers/user');

router.get('/:id', userController.getUserById);
router.post('/create', userController.createUser);
router.post('/delete', userController.deleteUser);
router.get('/', userController.getUsers);
router.put('/update', userController.updateUser);

module.exports = router;