// http server that supports 4 routes (/sum, /sub, /div, /mul)

const express = require("express");

const app = express();

app.use(express.json());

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


app.get("/",function(req, res) {
    res.sendFile(`C:/Users/ajay/OneDrive/Desktop/100Xbackend/calculator/index.html`);
})

//http:localhost:3002/sum/1/200              ->       /// Path Parameters 
app.post("/sum", function(req, res) {
    const a = parseInt(req.body.a); // string -> after parsing it will become number 
    const b = parseInt(req.body.b); // string 

    const sum = a + b;

    res.json({
        ans : sum
    })

    // res.send(sum.toString());

    // res.send("<b><u>" + sum.toString()+ "</u></b>");
})

app.post("/multiply", function(req, res){
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    const mul = a * b;

    // res.json({
    //     ans : mul
    // })

    res.send("<b><u>" + mul.toString()+ "</u></b>")
})

app.listen(3002);