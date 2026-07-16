// http server that supports 4 routes (/sum, /sub, /div, /mul)

const express = require("express");

const app = express();

//http:localhost:3002/sum?a=1&b=2            ->       /// QueryParameters 
// app.get("/sum", function(req, res) {
//     const a = parseInt(req.query.a); // string -> after parsing it will become number 
//     const b = parseInt(req.query.b); // string 

//     const sum = a + b;

//     // res.json({
//     //     ans : sum
//     // })

//     // res.send(sum.toString());

//     res.send("<b><u>" + sum.toString()+ "</u></b>");
// })


//http:localhost:3002/sum/1/200              ->       /// Path Parameters 
app.get("/sum/:a/:b", function(req, res) {
    const a = parseInt(req.params.a); // string -> after parsing it will become number 
    const b = parseInt(req.params.b); // string 

    const sum = a + b;

    // res.json({
    //     ans : sum
    // })

    // res.send(sum.toString());

    res.send("<b><u>" + sum.toString()+ "</u></b>");
})

app.get("/multiply/:a/:b", function(req, res){
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);

    const mul = a * b;

    // res.json({
    //     ans : mul
    // })

    res.send("<b><u>" + mul.toString()+ "</u></b>")
})

app.listen(3002);