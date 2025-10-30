export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePostContent = (content) => {
  if (!content || content.trim().length === 0) {
    return { valid: false, error: 'Content cannot be empty' };
  }
  
  if (content.length > 3000) {
    return { valid: false, error: 'Content must be less than 3000 characters' };
  }
  
  return { valid: true };
};

export const validateOnboardingStep = (step, data) => {
  switch (step) {
    case 1:
      if (!data.industries || data.industries.length === 0) {
        return { valid: false, error: 'Please select at least one industry' };
      }
      if (data.industries.length > 6) {
        return { valid: false, error: 'You can select maximum 6 industries' };
      }
      break;
    
    case 2:
      if (!data.topics || data.topics.length === 0) {
        return { valid: false, error: 'Please select at least one topic' };
      }
      if (data.topics.length > 6) {
        return { valid: false, error: 'You can select maximum 6 topics' };
      }
      break;
    
    case 3:
      if (!data.contentPreferences || data.contentPreferences.length === 0) {
        return { valid: false, error: 'Please select at least one content preference' };
      }
      if (data.contentPreferences.length > 6) {
        return { valid: false, error: 'You can select maximum 6 content preferences' };
      }
      break;
    
    case 4:
      if (!data.tone) {
        return { valid: false, error: 'Please select a tone' };
      }
      break;
  }
  
  return { valid: true };
};