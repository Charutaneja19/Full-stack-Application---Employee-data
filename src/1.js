const express = require('express');
const app = express();


const data = [
    {
        id: 1,
        name: "Charu",
        designation: 'Software Engineer',
        departement: 'Tech'
    },
    {
        id: 2,
        name: 'Priyanshi',
        designation: 'Software Engineer',
        departement: 'Tech'
    }
];

app.get('./fetchData',(req,res)=> {
    res.json(data);
});

app.listen(3002, ()=> {
    console.log('started- my app');
})