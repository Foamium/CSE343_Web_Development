const express = require('express');
const postRouter = require('./routes/postRouter');
const app = express();
app.use(express.json());

app.use('/posts', postRouter);

app.get("/api/health", (req, res) => 
    res.json({ status: "ok" }));

module.exports = app;