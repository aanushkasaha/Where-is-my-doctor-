const express=require('express')
const colors=require('colors')
const morgan=require('morgan')
const dotenv=require('dotenv')
const connectDB = require('./config/db')

//dotenv configure
dotenv.config()

//mongoDB connection
connectDB();

//rest object
const app=express()

//middleware
app.use(express.json())
app.use(morgan('dev'))

//routes
app.use('/api/v1/user', require("./routes/userRoutes"));

//port
const port=process.env.PORT ||8080

app.listen(port,() => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${process.env.PORT}`
        .bgCyan.white);
});
