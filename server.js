//const express = require('express');
const app = require('./index');
require('dotenv').config();

PORT = process.env.PORT || 3000;
app.listen( PORT, () => {
    console.log(`Server is running on http://${process.env.DB_HOST}:${PORT}`);
});