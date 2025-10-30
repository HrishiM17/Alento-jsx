const axios = require('axios');

exports.publishPost = async (user, post) => {
  try {
    const linkedin = axios.create({
      baseURL: 'https://api.linkedin.com/v2',
      headers: {
        'Authorization': `Bearer ${user.accessToken}`,
        'Content-Type': 'application/json',
        'X-Restli-Protocol-Version': '2.0.0'
      }
    });

    // Get user's LinkedIn profile ID
    const profileResponse = await linkedin.get('/me');
    const authorUrn = `urn:li:person:${profileResponse.data.id}`;

    // Create post
    const postData = {
      author: authorUrn,
      lifecycleState: 'PUBLISHED',
      specificContent: {
        'com.linkedin.ugc.ShareContent': {
          shareCommentary: {
            text: post.content
          },
          shareMediaCategory: 'NONE'
        }
      },
      visibility: {
        'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC'
      }
    };

    const response = await linkedin.post('/ugcPosts', postData);

    return {
      id: response.data.id,
      success: true
    };
  } catch (error) {
    console.error('LinkedIn API error:', error.response?.data || error.message);
    throw new Error('Failed to publish post to LinkedIn');
  }
};

exports.getPostAnalytics = async (user, linkedinPostId) => {
  try {
    const linkedin = axios.create({
      baseURL: 'https://api.linkedin.com/v2',
      headers: {
        'Authorization': `Bearer ${user.accessToken}`,
        'X-Restli-Protocol-Version': '2.0.0'
      }
    });

    const response = await linkedin.get(`/socialActions/${linkedinPostId}`);

    return {
      likes: response.data.likesSummary?.totalLikes || 0,
      comments: response.data.commentsSummary?.totalComments || 0,
      shares: response.data.sharesSummary?.totalShares || 0,
      impressions: response.data.impressionCount || 0
    };
  } catch (error) {
    console.error('LinkedIn Analytics API error:', error);
    return null;
  }
};