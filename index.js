const express = require('express');
const app = express();
const cors = require('cors');
const port =3000;

app.use= (cors());
app.use = (express.json())

app.get('/',(req,res)=>{
    res.send("Make your day with a cup coffee")
})

app.listen(port,()=>{
    console.log("Coffee server in running")
})