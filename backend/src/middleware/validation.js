const Joi = require('joi');

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }
    
    next();
  };
};

// Validation schemas
const schemas = {
  onboardingPreferences: Joi.object({
    industries: Joi.array().items(Joi.string()).min(1).max(6).required(),
    topics: Joi.array().items(Joi.string()).min(1).max(6).required(),
    contentPreferences: Joi.array().items(Joi.string()).min(1).max(6).required(),
    tone: Joi.string().valid('casual', 'professional', 'motivational', 'inspirational', 'informative').required()
  }),

  createPost: Joi.object({
    content: Joi.string().min(1).max(3000).required(),
    media: Joi.array().items(Joi.object({
      type: Joi.string().valid('image', 'video'),
      url: Joi.string().uri()
    })),
    hashtags: Joi.array().items(Joi.string()),
    status: Joi.string().valid('draft', 'scheduled', 'published')
  }),

  schedulePost: Joi.object({
    scheduledAt: Joi.date().iso().greater('now').required()
  }),

  aiGenerate: Joi.object({
    prompt: Joi.string().min(10).max(500).required()
  })
};

module.exports = { validateRequest, schemas };