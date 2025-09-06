const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./user');
const Post = require('./post');

const Comment = sequelize.define('Comment', {
  content: { type: DataTypes.TEXT, allowNull: false }
});

Comment.belongsTo(User);
Comment.belongsTo(Post);
User.hasMany(Comment);
Post.hasMany(Comment);

module.exports = Comment;
