const Post = require('../models/post');

// Create a post
exports.createPost = async (req, res) => {
  const { title, content } = req.body;
  try {
    const post = await Post.create({ title, content, UserId: req.user.id });
    res.json(post);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get all posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
