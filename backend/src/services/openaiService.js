const { Configuration, OpenAIApi } = require('openai');

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY
});
const openai = new OpenAIApi(configuration);

exports.generateContent = async (prompt, preferences) => {
  try {
    const systemPrompt = `You are a professional LinkedIn content writer. 
Generate a LinkedIn post based on the user's preferences:
- Tone: ${preferences?.tone || 'professional'}
- Industries: ${preferences?.industries?.join(', ') || 'general'}
- Topics: ${preferences?.topics?.join(', ') || 'general'}

Create engaging, authentic content that sounds natural and personal. Keep it under 2000 characters.`;

    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Failed to generate content');
  }
};

exports.improveContent = async (content, preferences) => {
  try {
    const systemPrompt = `You are a professional LinkedIn content editor. 
Improve the following LinkedIn post while maintaining the core message.
Make it more engaging, clear, and professional.
Tone preference: ${preferences?.tone || 'professional'}`;

    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Improve this post: ${content}` }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Failed to improve content');
  }
};

exports.generateHashtags = async (content) => {
  try {
    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [
        { 
          role: 'system', 
          content: 'Generate 5-8 relevant hashtags for the following LinkedIn post. Return only hashtags separated by spaces, each starting with #.'
        },
        { role: 'user', content: content }
      ],
      max_tokens: 100,
      temperature: 0.5
    });

    const hashtagString = response.data.choices[0].message.content.trim();
    return hashtagString.split(' ').filter(tag => tag.startsWith('#'));
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Failed to generate hashtags');
  }
};