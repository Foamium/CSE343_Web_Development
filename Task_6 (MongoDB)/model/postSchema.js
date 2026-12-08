const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    comments: Array
});

module.exports = mongoose.model("Posts", postSchema);