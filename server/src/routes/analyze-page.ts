import { Router, Request, Response } from 'express';
import { analyzeContent } from '../services/ai.js';
import type { AnalyzePageRequest, AnalyzePageResponse, ErrorResponse } from '../types/api.js';

const router = Router();

/**
 * POST /api/analyze-page
 * Analyzes page content using AI to generate spooky insights
 */
router.post('/', async (req: Request<{}, AnalyzePageResponse | ErrorResponse, AnalyzePageRequest>, res: Response<AnalyzePageResponse | ErrorResponse>) => {
  const { text, url } = req.body;

  // Validate text is provided
  if (!text) {
    console.error('[analyze-page] Error: Text content is required');
    return res.status(400).json({ 
      error: 'Text content is required for analysis',
      code: 'MISSING_TEXT'
    });
  }

  // Validate text is not empty or just whitespace
  if (text.trim().length === 0) {
    console.error('[analyze-page] Error: Text content is empty');
    return res.status(400).json({ 
      error: 'Text content cannot be empty',
      code: 'EMPTY_TEXT'
    });
  }

  try {
    console.log(`[analyze-page] Analyzing content${url ? ` from ${url}` : ''} (${text.length} chars)`);
    const analysis = await analyzeContent(text, url);
    
    console.log(`[analyze-page] Success: Haunted score ${analysis.hauntedScore}/10, ${analysis.spookyHighlights.length} highlights`);
    return res.json(analysis);
  } catch (error: any) {
    // Log the error with details
    console.error(`[analyze-page] Error analyzing content:`, error.message);
    
    // Return service unavailable for AI failures
    return res.status(503).json({ 
      error: 'AI analysis temporarily unavailable',
      details: error.message,
      code: 'AI_SERVICE_ERROR'
    });
  }
});

export default router;
