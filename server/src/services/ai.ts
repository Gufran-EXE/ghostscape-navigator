import OpenAI from 'openai';
import type { AnalyzePageResponse } from '../types/api.js';

let openai: OpenAI | null = null;
let apiKeyWarningLogged = false;

// Initialize OpenAI client and check for API key at startup
export function initializeAI() {
  const apiKey = process.env.OPENAI_API_KEY;
  
  // Check if API key exists and is not a placeholder
  const isValidKey = apiKey && 
                     apiKey.trim() !== '' && 
                     !apiKey.includes('your_openai_api_key_here') &&
                     !apiKey.includes('your-api-key');
  
  if (isValidKey) {
    openai = new OpenAI({
      apiKey: apiKey,
    });
    return true;
  } else {
    openai = null;
    if (!apiKeyWarningLogged) {
      console.warn('⚠️  WARNING: OPENAI_API_KEY not found in environment variables.');
      console.warn('⚠️  AI analysis features will return fallback responses.');
      console.warn('⚠️  Add OPENAI_API_KEY to your .env file to enable AI features.');
      apiKeyWarningLogged = true;
    }
    return false;
  }
}

/**
 * Validates and normalizes the AI analysis response
 */
function validateAnalysisResponse(data: any): AnalyzePageResponse {
  // Ensure hauntedScore is an integer between 0-10
  let hauntedScore = parseInt(data.hauntedScore, 10);
  if (isNaN(hauntedScore) || hauntedScore < 0) {
    hauntedScore = 0;
  } else if (hauntedScore > 10) {
    hauntedScore = 10;
  }

  // Ensure spookyHighlights is an array with 3-7 items
  let spookyHighlights = Array.isArray(data.spookyHighlights) 
    ? data.spookyHighlights.filter((h: any) => typeof h === 'string' && h.length > 0)
    : [];
  
  if (spookyHighlights.length < 3) {
    // Pad with generic highlights if needed
    while (spookyHighlights.length < 3) {
      spookyHighlights.push('Mysterious content detected');
    }
  } else if (spookyHighlights.length > 7) {
    spookyHighlights = spookyHighlights.slice(0, 7);
  }

  // Ensure ghostedAds is an array
  const ghostedAds = Array.isArray(data.ghostedAds)
    ? data.ghostedAds.filter((ad: any) => typeof ad === 'string' && ad.length > 0)
    : [];

  // Ensure spookifiedDescription is a string with appropriate length
  let spookifiedDescription = typeof data.spookifiedDescription === 'string' 
    ? data.spookifiedDescription 
    : '';
  
  if (spookifiedDescription.length < 100) {
    // Use summary if it's long enough, otherwise use a default spooky description
    const fallback = (typeof data.summary === 'string' && data.summary.length >= 100) 
      ? data.summary 
      : 'A mysterious page shrouded in digital fog, its secrets hidden in the shadows of the web. The content within speaks of unknown terrors and digital phantoms that haunt the corridors of cyberspace.';
    spookifiedDescription = fallback;
  } else if (spookifiedDescription.length > 1000) {
    spookifiedDescription = spookifiedDescription.substring(0, 1000);
  }

  return {
    summary: typeof data.summary === 'string' ? data.summary : 'Content analyzed',
    hauntedScore,
    spookyHighlights,
    ghostedAds,
    spookifiedDescription,
  };
}

/**
 * Returns a graceful fallback response when API key is not configured
 */
function getFallbackResponse(content: string): AnalyzePageResponse {
  return {
    summary: "⚠️ OpenAI API key not configured. Add OPENAI_API_KEY to .env file to enable AI-powered analysis.",
    hauntedScore: 0,
    spookyHighlights: [
      "Configure your API key to unlock spooky insights",
      "AI features await in the shadows",
      "The spirits need an API key to communicate"
    ],
    ghostedAds: [],
    spookifiedDescription: "In the depths of the digital realm, a page lies dormant, waiting for the ancient API key to awaken its secrets. Without this mystical token, the spirits cannot analyze the haunted content that dwells within these bytes. Configure your environment, brave soul, and unlock the supernatural powers that await."
  };
}

export async function analyzeContent(content: string, url?: string): Promise<AnalyzePageResponse> {
  // Return fallback if no API key
  if (!openai) {
    return getFallbackResponse(content);
  }

  try {
    const prompt = `Analyze this webpage content and provide a comprehensive spooky analysis.

URL: ${url || 'Unknown'}
Content: ${content.substring(0, 3000)}

Provide your analysis in the following JSON format:
{
  "summary": "A concise 2-3 sentence summary of the page content",
  "hauntedScore": <integer from 0-10, where 0 is not spooky at all and 10 is extremely dark/horror-related>,
  "spookyHighlights": ["3 to 7 eerie, intense, or interesting phrases from the content"],
  "ghostedAds": ["descriptions of any advertisement or promotional content detected"],
  "spookifiedDescription": "A 1-2 paragraph horror-style rewrite of the page's core idea, dramatic and Halloween-themed"
}

Important:
- hauntedScore must be an integer between 0 and 10
- spookyHighlights must contain between 3 and 7 items
- spookifiedDescription should be 100-1000 characters (1-2 paragraphs)
- Make it fun and spooky!`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const result = response.choices[0].message.content;
    const parsed = JSON.parse(result || '{}');
    
    return validateAnalysisResponse(parsed);
  } catch (error) {
    // Log the error for debugging
    console.error('❌ OpenAI API error during analysis:', error);
    
    // Return a graceful error response
    return {
      summary: "👻 The spirits encountered an error while analyzing this page. Please try again.",
      hauntedScore: 0,
      spookyHighlights: [
        "AI analysis temporarily unavailable",
        "The digital realm is experiencing disturbances",
        "Try summoning the spirits again"
      ],
      ghostedAds: [],
      spookifiedDescription: "A mysterious error has occurred in the haunted circuits of the AI realm. The spirits are temporarily unable to analyze this content. Fear not, brave navigator—try your request again, and the supernatural forces may respond."
    };
  }
}
