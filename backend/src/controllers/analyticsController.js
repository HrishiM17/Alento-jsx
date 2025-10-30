const Post = require('../models/Post');

exports.getOverview = async (req, res) => {
  try {
    const posts = await Post.find({ 
      userId: req.user._id,
      status: 'published'
    });

    const totalViews = posts.reduce((sum, post) => sum + (post.analytics?.impressions || 0), 0);
    const totalLikes = posts.reduce((sum, post) => sum + (post.analytics?.likes || 0), 0);
    const totalComments = posts.reduce((sum, post) => sum + (post.analytics?.comments || 0), 0);
    const totalShares = posts.reduce((sum, post) => sum + (post.analytics?.shares || 0), 0);

    res.json({
      totalPosts: posts.length,
      totalViews,
      totalLikes,
      totalComments,
      totalShares,
      topPosts: posts.sort((a, b) => 
        (b.analytics?.likes || 0) - (a.analytics?.likes || 0)
      ).slice(0, 5)
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analytics' });
  }
};

exports.getPostAnalytics = async (req, res) => {
  try {
    const post = await Post.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json({ analytics: post.analytics });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching post analytics' });
  }
};