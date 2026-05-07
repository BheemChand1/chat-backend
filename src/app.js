require("dotenv").config();
const express = require("express");
const app = express();

// Security + parsing middleware
app.use(express.json());

//test route
app.get("/", (req, res) => {
    res.send("server is running");
})

module.exports = app;