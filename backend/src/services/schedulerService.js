const Queue = require('bull');
const Post = require('../models/Post');
const User = require('../models/User');
const linkedinService = require('./linkedinService');

const postQueue = new Queue('scheduled-posts', process.env.REDIS_URL || 'redis://127.0.0.1:6379');

// Process scheduled posts
postQueue.process(async (job) => {
  const { postId } = job.data;

  try {
    const post = await Post.findById(postId);
    const user = await User.findById(post.userId);

    if (!post || !user) {
      throw new Error('Post or user not found');
    }

    // Publish to LinkedIn
    const result = await linkedinService.publishPost(user, post);

    // Update post status
    post.status = 'published';
    post.publishedAt = new Date();
    post.linkedinPostId = result.id;
    await post.save();

    console.log(`Post ${postId} published successfully`);
  } catch (error) {
    console.error(`Failed to publish scheduled post ${postId}:`, error);
    
    // Update post status to failed
    await Post.findByIdAndUpdate(postId, { status: 'failed' });
    throw error;
  }
});

exports.schedulePost = async (post) => {
  const delay = new Date(post.scheduledAt).getTime() - Date.now();

  if (delay < 0) {
    throw new Error('Scheduled time must be in the future');
  }

  await postQueue.add(
    { postId: post._id.toString() },
    { delay }
  );

  console.log(`Post ${post._id} scheduled for ${post.scheduledAt}`);
};