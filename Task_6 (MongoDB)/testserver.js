const express = require('express');
const mongoose = require('mongoose')
const postRouter = require('./routes/postRouter')
const uri = '' //Insert connection string
const app = express();

app.use(express.json());

app.use('/posts', postRouter)

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log("Connected to database succesfully.")
    }
    catch (error) {
        console.log(error);
    }
}

databaseConnect();

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000")
});