// const express = require('express');
import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());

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
    },
    {
        id: 3,
        name: 'Priya',
        designation: 'Analyst',
        departement: 'Sales'
    },
    {
        id: 4,
        name: 'Rohit',
        designation: 'Manager',
        departement: 'Marketing'
    },
    {
        id: 5,
        name: 'Kanika',
        designation: 'Teacher',
        departement: 'Computer Science'
    },
];

app.get('/fetchData',(req,res)=> {
    const { filterType, filterValue } = req.query;
    console.log(req.query);
    console.log(filterType);
    console.log(filterValue);

    let dataToReturn;
    if (filterType === 'id'){
        const a = Number(filterValue);
        dataToReturn = data.filter((data) => 
            data.id == a
        )
    } else if ( filterType === 'name'){
        dataToReturn = data.filter((data) => 
            data.name == filterValue
        )
    } else if (filterType === 'departement') {
        dataToReturn = data.filter((data) => 
            data.departement == filterValue
        )
    }
    res.json(dataToReturn);
});

app.listen(3002, ()=> {
    console.log('started- my app');
})