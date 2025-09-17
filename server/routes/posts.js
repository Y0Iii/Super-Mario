const express = require('express');
const router = express.Router();

// Sample in-memory storage for posts
let posts = [];

// Route to create a new post
router.post('/', (req, res) => {
    const { image, statement } = req.body;
    const newPost = { id: posts.length + 1, image, statement };
    posts.push(newPost);
    res.status(201).json(newPost);
});

// Route to get all posts
router.get('/', (req, res) => {
    res.json(posts);
});

// Route to update a post
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { image, statement } = req.body;
    const postIndex = posts.findIndex(post => post.id === parseInt(id));

    if (postIndex !== -1) {
        posts[postIndex] = { id: parseInt(id), image, statement };
        res.json(posts[postIndex]);
    } else {
        res.status(404).json({ message: 'Post not found' });
    }
});

// Route to delete a post
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    posts = posts.filter(post => post.id !== parseInt(id));
    res.status(204).send();
});

module.exports = router;