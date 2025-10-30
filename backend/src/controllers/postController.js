const Post = require('../models/Post');

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find({ userId: req.user._id })
      .sort({ createdAt: -1 });
    
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts' });
  }
};

exports.getPost = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching post' });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { content, media, hashtags, status } = req.body;

    const post = await Post.create({
      userId: req.user._id,
      content,
      media: media || [],
      hashtags: hashtags || [],
      status: status || 'draft'
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error creating post', error: error.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const { content, media, hashtags, status } = req.body;

    post.content = content || post.content;
    post.media = media || post.media;
    post.hashtags = hashtags || post.hashtags;
    post.status = status || post.status;

    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error updating post' });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.deleteOne();

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting post' });
  }
};

exports.publishPost = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Publish to LinkedIn
    const linkedinService = require('../services/linkedinService');
    const result = await linkedinService.publishPost(req.user, post);

    post.status = 'published';
    post.publishedAt = new Date();
    post.linkedinPostId = result.id;
    await post.save();

    res.json({ message: 'Post published successfully', post });
  } catch (error) {
    res.status(500).json({ message: 'Error publishing post', error: error.message });
  }
};

exports.schedulePost = async (req, res) => {
  try {
    const { scheduledAt } = req.body;
    
    const post = await Post.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    post.status = 'scheduled';
    post.scheduledAt = new Date(scheduledAt);
    await post.save();

    // Add to job queue
    const schedulerService = require('../services/schedulerService');
    await schedulerService.schedulePost(post);

    res.json({ message: 'Post scheduled successfully', post });
  } catch (error) {
    res.status(500).json({ message: 'Error scheduling post' });
  }
};
