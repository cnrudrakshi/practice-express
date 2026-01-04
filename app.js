const expresss = require('express')
const app = expresss();
const courseRoutes = require('./routes/courses');
const createdatabaseConnection = require('./db');

createdatabaseConnection();
app.use(expresss.json());
app.use('/courses',courseRoutes);



app.listen(4400, ()=>{
    console.log("application running on port 4400....")
})