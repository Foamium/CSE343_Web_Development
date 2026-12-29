const mongoose = require('mongoose');
const uri = process.env.MONGO_URI;
const app = require('./app');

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

app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`)
})