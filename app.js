const express = require('express');
const app = express();
const cors = require('cors');
const dbConnect = require('./config/dbConnect');
require('dotenv').config();
const UserRoutes = require('./routes/UserRoutes');

app.use(cors());
app.use(express.json());
app.use('/api',UserRoutes);

app.listen(process.env.PORT || 5000, ()=>{
    console.log("server started");
     dbConnect();

});