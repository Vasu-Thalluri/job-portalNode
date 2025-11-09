const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/users/user");
const adminRoutes = require("./routes/users/admin");
const companyRoutes = require("./routes/company");
const postJobRoutes = require("./routes/postJob");
const applyJobRoutes = require("./routes/applyJob");

const app = express();
require("dotenv").config();
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());

app.use("/user", userRoutes);
app.use("/admin", adminRoutes);
app.use("/company", companyRoutes);
app.use("/job", postJobRoutes);
app.use("/apply", applyJobRoutes);

module.exports = app;
