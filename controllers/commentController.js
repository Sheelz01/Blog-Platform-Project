const Comment = require('../models/comment');

// Add comment
exports.addComment = async (req, res) => {
  const { content, PostId } = req.body;
  try {
    const comment = await Comment.create({ content, PostId, UserId: req.user.id });
    res.json(comment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
