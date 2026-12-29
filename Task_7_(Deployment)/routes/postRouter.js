const express = require('express')
const Posts = require('.././model/postSchema')
const { ObjectId } = require('mongodb')
const router = express.Router()

router.get("/", async (req, res) => {
    console.log("Sending all posts")
    const allposts = await Posts.find()
    return res.json(allposts);
});

router.get("/:id", async (req, res) => {
    const given_id = req.params.id
    const post = await Posts.findOne({ _id: new ObjectId(given_id) })
    if (!post) {
        return res.status(404).send("Id not found.")
    }
    console.log(`Sending post ${given_id}`)
    return res.json(post);
});

router.get("/:id/comments", async (req, res) => {
    const given_id = req.params.id
    const post = await Posts.findOne({ _id: new ObjectId(given_id) })
    if (!post) {
        return res.status(404).send("Id not found.")
    }
    console.log(`Sending comments of post ${given_id}`)
    return res.json(post["comments"]);
})

router.delete("/:id", async (req, res) => {
    const given_id = req.params.id
    console.log(`Deleting post ${given_id}`)
    const result = await Posts.deleteOne({ _id: new ObjectId(given_id) })
    if (result.matchedCount === 0) {
        return res.status(404).send("Id not found.")
    }
    return res.status(204).end()
})

router.post("/", async (req, res) => {
    if (!req.body || !Object.hasOwn(req.body, "title") || !Object.hasOwn(req.body, "content"))
    {
        return res.status(400).send("Request body does not match keys or is empty.")
    }
    const newpost = new Posts({title: req.body['title'], content: req.body['content'], comments: []})
    await newpost.save()
    console.log(`Adding post ${JSON.stringify(newpost)}`)
    return res.status(201).json(newpost)
});

router.post("/:id/comments", async (req, res) => {
    const given_id = req.params.id
    if (!req.body || !Array.isArray(req.body['comments'])){
        return res.status(400).send("Request body must contain a 'comments' array.")
    }
    const post = await Posts.findOne( {_id: new ObjectId(given_id)} )
    if (!post) {
        return res.status(404).send("Id not found.")
    }
    const result = await Posts.updateOne({ _id: new ObjectId(given_id) }, { $set: {comments: [...post['comments'], ...req.body['comments']]} })

    console.log(`Posting comment to post ${given_id}`)
    return res.status(201).json(result)
})

router.put("/:id", async (req, res) => {
    const hasTitle = Object.hasOwn(req.body, "title")
    const hasContent = Object.hasOwn(req.body, "content")
    if (!req.body || (!hasTitle && !hasContent)){
        return res.status(400).send("Request body does not match keys or is empty.")
    }
    const given_id = req.params.id
    const update = {};
    if (hasTitle) {update['title'] = req.body['title']}
    if (hasContent) {update['content'] = req.body['content']}
    const result = await Posts.updateOne({ _id: new ObjectId(given_id) }, {$set: update })
    if (result.matchedCount === 0) {
        return res.status(404).send("Id not found.")
    }
    console.log(`Updating post ${given_id}`)
    return res.status(204).json(result)
})

module.exports = router