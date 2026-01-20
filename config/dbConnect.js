const mongoose =require('mongoose');
require('dotenv').config();

async function dbConnect(){
    try{
        await mongoose.connect(process.env.DB_URL)

    }catch(err){
        console.error('Database connection error:', err.message);
    }
}

module.exports = dbConnect;