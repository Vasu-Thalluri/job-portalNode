const express = require('express');
const routes = express.Router();
const applyJobController = require('../controllers/applyJob');

routes.post('/job', applyJobController.applyJob);
routes.get('/application', applyJobController.getUserJobs);
routes.put('/updateJob', applyJobController.updateAplliedJobs);
routes.put('/:id/status', applyJobController.updateStatus);

module.exports = routes;