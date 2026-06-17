const mongoose = require('mongoose');

const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const url = "mongodb+srv://manjoorahmad9170:123@cluster0.huclx8v.mongodb.net/mydb?appName=Cluster0";

mongoose.connect(url)

.then((result) => {
    console.log("database connection");
    
}).catch((err) => {
    console.log("err");
});