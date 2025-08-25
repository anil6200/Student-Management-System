const express=require('express');
const app=express();
const dbConnect=require('./config/database');
app.use(express.json());

require('dotenv').config();
const PORT=process.env.PORT||5000;

const route=require('./routes/student.route');
app.use('/api',route);

app.listen(PORT,()=>{
    console.log(`port started at ${PORT}`)
    dbConnect();
})

app.get('/', (request,response)=>{
    response.send("Default Route");
})