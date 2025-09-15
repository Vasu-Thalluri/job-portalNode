const express = require('express');
const cors = require('cors');
require('dotenv').config();

//const userRoutes = require('./routes/user');
const userRoutes = require('./routes/users/user');
const adminRoutes = require('./routes/users/admin');
//const jobRoutes = require('./routes/job');
//const skillRoutes = require('./routes/skill');
const companyRoutes = require('./routes/company');
//const applicationRoutes = require('./routes/application');
const postJobRoutes = require('./routes/postJob');
const applyJobRoutes = require('./routes/applyJob');

const app = express();
require('dotenv').config();
app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
// app.post('/logout', (req, res) => {
//   res.clearCookie('token'); // name of your cookie
//   res.status(200).json({ message: 'Logged out successfully' });
// });

app.use(express.json());

app.use('/user', userRoutes);
app.use('/admin', adminRoutes);
// app.use('/job', jobRoutes);
//app.use('/skill', skillRoutes);
app.use('/company', companyRoutes);
// app.use('/application', applicationRoutes);
app.use('/job', postJobRoutes);
app.use('/apply', applyJobRoutes);

module.exports = app;