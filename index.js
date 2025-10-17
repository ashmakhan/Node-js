// Server Using Express
const express = require('express');
const app = express();

const users = [{"id":1 ,"Naam":"Ashma", "Branch":"IT"},
];

// api endpoint
app.get('/api/user',(req,res)=>{
    res.send(`Hello world ! <h1> I am the response!!</h1>`);
});

app.get('/api/jankari',(req,res)=>{
    res.json(users);
});

// server running
app.listen(3000,()=>{
    console.log(`"Blog backend server running`);
});