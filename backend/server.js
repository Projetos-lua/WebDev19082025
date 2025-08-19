const express = require("express");
const app = express();
const Port = 5001;

app.get("/teste",(req,res)=>{
    res.send("Olá Servidor teste OK")
});

app.get("/sistema", (req,res) => {
    res.send("Seja bem-vindo ao sistema")
});

app.get("/sobre", (req,res) =>{
    res.send("Página sobre")
});


app.listen(Port, ()=>{
    console.log(`Servidor Rodando http://localhost:${Port}`)
})