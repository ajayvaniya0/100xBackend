// http server that supports 4 routes (/sum, /sub, /div, /mul)

const express = require("express");

const app = express();

//http:localhost:3002/sum?a=1&b=2
app.get("/sum", function(req, res) {
    const a = parseInt(req.query.a); // string -> after parsing it will become number 
    const b = parseInt(req.query.b); // string 

    const sum = a + b;

    res.json({
        ans : sum
    })
})


app.listen(3002);