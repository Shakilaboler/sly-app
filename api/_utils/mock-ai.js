// api/_utils/mock-ai.js
/**
 * Mock AI utilities for development and testing
 */

// Sample tones that the AI can adopt
const TONES = {
  PROFESSIONAL: {
    name: 'Professional',
    description: 'Clear, direct, and business-appropriate language',
    keywords: ['clear', 'concise', 'professional', 'formal', 'direct'],
  },
  CASUAL: {
    name: 'Casual',
    description: 'Relaxed, conversational tone with everyday language',
    keywords: ['casual', 'relaxed', 'friendly', 'conversational'],
  },
  CONFIDENT: {
    name: 'Confident',
    description: 'Assertive, authoritative tone with strong language',
    keywords: ['confident', 'assertive', 'certain', 'definitive'],
  },
  WARM: {
    name: 'Warm',
    description: 'Approachable, empathetic, and supportive language',
    keywords: ['warm', 'empathetic', 'caring', 'supportive', 'understanding'],
  },
  FUNNY: {
    name: 'Funny',
    description: 'Humorous, light-hearted language with casual elements',
    keywords: ['funny', 'humorous', 'witty', 'light', 'playful'],
  },
};

/**
 * Analyze text to detect the writer's tone
 * @param {string} text - The text to analyze
 * @returns {object} - Detected tones with confidence scores
 */
export const detectTone = (text) => {
  // In a real implementation, this would use NLP/ML
  // This is a simple mock that looks for keywords
  
  const lowercaseText = text.toLowerCase();
  const results = {};
  
  Object.entries(TONES).forEach(([key, tone]) => {
    // Calculate "confidence" based on keyword matches
    const matchCount = tone.keywords.reduce((count, keyword) => {
      return count + (lowercaseText.includes(keyword) ? 1 : 0);
    }, 0);
    
    // Add random variation to make it seem more realistic
    const confidence = Math.min(
      0.95, // Cap at 95%
      0.3 + (matchCount * 0.1) + (Math.random() * 0.2)
    );
    
    results[key] = {
      name: tone.name,
      confidence: parseFloat(confidence.toFixed(2)),
    };
  });
  
  return results;
};

/**
 * Generate a writing sample in the user's detected style
 * @param {string} originalText - User's original writing sample
 * @param {string} tone - Selected tone preference
 * @param {string} topic - Topic to write about
 * @returns {object} - Generated text with metadata
 */
export const generateSample = (originalText, tone, topic = 'email') => {
  // In production, this would call an actual LLM API
  
  // Detect tones in original text
  const detectedTones = detectTone(originalText);
  
  // Sort tones by confidence
  const sortedTones = Object.entries(detectedTones)
    .sort((a, b) => b[1].confidence - a[1].confidence);
  
  // Use highest confidence tone or user selected tone
  const dominantTone = tone || sortedTones[0][0];
  const toneInfo = TONES[dominantTone] || TONES.PROFESSIONAL;
  
  // Generate mock sample based on tone
  let sampleText = '';
  
  // Extract user's name if available from the text (simple heuristic)
  const nameMatch = originalText.match(/(?:I am|I'm|my name is) (\w+)/i);
  const userName = nameMatch ? nameMatch[1] : 'User';
  
  switch (toneInfo.name.toUpperCase()) {
    case 'PROFESSIONAL':
      sampleText = `Dear Team,\n\nI wanted to share some thoughts on our recent project milestones. The progress we've made is significant, and I believe we're on track to meet our quarterly objectives.\n\nPlease review the attached report and let me know if you have any questions or need clarification on any points.\n\nBest regards,\n${userName}`;
      break;
    case 'CASUAL':
      sampleText = `Hey everyone,\n\nJust wanted to check in about how things are going with the project. I think we're making good progress and should hit our targets without too much stress.\n\nTake a look at what I put together and let me know what you think!\n\nCheers,\n${userName}`;
      break;
    case 'CONFIDENT':
      sampleText = `Team,\n\nI've analyzed our project trajectory and can confirm we will exceed our quarterly goals. The data clearly indicates our strategy is working exceptionally well.\n\nReview the comprehensive analysis I've prepared. I'm available to address any questions you may have.\n\nRegards,\n${userName}`;
      break;
    case 'WARM':
      sampleText = `Hello everyone,\n\nI hope you're all doing well today. I wanted to share some wonderful news about our project progress. Everyone's hard work is really paying off, and I'm so appreciative of all your contributions.\n\nI've attached a little update for you to look through when you have time. Please don't hesitate to reach out if you need any support or have questions.\n\nWarmly,\n${userName}`;
      break;
    case 'FUNNY':
      sampleText = `Hey team,\n\nSurvival update from project-land: we're still alive and kicking! Our metrics are through the roof (unlike my houseplant, RIP).\n\nCheck out the attached report that I definitely didn't finish at 2 AM with questionable amounts of coffee. Feedback welcome, especially if it's positive!\n\nStaying caffeinated,\n${userName}`;
      break;
    default:
      sampleText = `Hello,\n\nI wanted to provide an update on our project status. We've made good progress toward our goals this quarter.\n\nPlease review the attached information and let me know if you have questions.\n\nRegards,\n${userName}`;
  }
  
  // Add a processing delay to simulate AI thinking time
  const processingTime = Math.floor(Math.random() * 800) + 500; // 500-1300ms
  
  return {
    text: sampleText,
    metadata: {
      detectedTones: sortedTones.slice(0, 3).map(([key, data]) => ({
        name: data.name,
        confidence: data.confidence,
      })),
      selectedTone: toneInfo.name,
      processingTime,
    }
  };
};

/**
 * Process writing sample to provide style feedback
 * @param {string} text - User's writing sample
 * @returns {object} - Analysis results and feedback
 */
export const analyzeWritingSample = (text) => {
  if (!text || text.length < 50) {
    return {
      error: 'Writing sample too short',
      message: 'Please provide at least 50 characters for accurate analysis',
    };
  }
  
  // Mock analysis metrics
  const wordCount = text.split(/\s+/).length;
  const sentenceCount = text.split(/[.!?]+\s/).length;
  const avgWordsPerSentence = Math.round(wordCount / Math.max(1, sentenceCount));
  
  // Detect tones
  const tones = detectTone(text);
  
  // Sort tones by confidence
  const sortedTones = Object.entries(tones)
    .sort((a, b) => b[1].confidence - a[1].confidence)
    .map(([key, data]) => ({
      name: data.name,
      confidence: data.confidence,
    }));
  
  return {
    metrics: {
      wordCount,
      sentenceCount,
      avgWordsPerSentence,
    },
    tones: sortedTones,
    dominantTone: sortedTones[0].name,
    feedback: {
      strengths: [
        "Your writing has a distinctive voice",
        "Good sentence structure variety",
        `Strong ${sortedTones[0].name.toLowerCase()} tone`
      ],
      suggestions: [
        "Consider varying paragraph length for better flow",
        "Try using more transition phrases between ideas",
        "Your messages will be more effective with clear calls to action"
      ]
    }
  };
};