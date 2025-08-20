const express = require("express");        // nạp express
const bodyParser = require("body-parser"); // nạp body-parser
const viewEngine = require("./viewEngine"); // nạp viewEngine
const initWebRoutes = require("./route/web");     // nạp file web từ Route
const connectDB = require("./configdb");   // nạp kết nối DB
require("dotenv").config();                       // nạp dotenv

let app = express();

// config app
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

viewEngine(app);
initWebRoutes(app);
connectDB();

let port = process.env.PORT || 6969;
app.listen(port, () => {
    console.log("Backend Nodejs is running on the port: " + port);
});
