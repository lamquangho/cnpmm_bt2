const express = require("express");

let configViewEngine = (app) => {
    app.use(express.static("./src/public")); // thư mục chứa static files
    app.set("view engine", "ejs");           // thiết lập view engine
    app.set("views", "./src/views");         // thư mục views
};

module.exports = configViewEngine;
