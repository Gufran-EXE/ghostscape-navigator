import { Router, Request, Response } from 'express';
import { fetchPageContent } from '../services/scraper.js';
import type { FetchPageRequest, FetchPageResponse, ErrorResponse } from '../types/api.js';

const router = Router();

/**
 * Validates if a URL is properly formatted and uses allowed protocols
 */
function isValidUrl(urlString: string): boolean {
  try {
    const url = new URL(urlString);
    // Only allow http and https protocols
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * POST /api/fetch-page
 * Fetches and sanitizes HTML content from a given URL
 */
router.post('/', async (req: Request<{}, FetchPageResponse | ErrorResponse, FetchPageRequest>, res: Response<FetchPageResponse | ErrorResponse>) => {
  const { url } = req.body;

  // Validate URL is provided
  if (!url) {
    console.error('[fetch-page] Error: URL is required');
    return res.status(400).json({ 
      error: 'URL is required',
      code: 'MISSING_URL'
    });
  }

  // Validate URL format and protocol
  if (!isValidUrl(url)) {
    console.error(`[fetch-page] Error: Invalid URL format or protocol - ${url}`);
    return res.status(400).json({ 
      error: 'Invalid URL format. Only HTTP and HTTPS protocols are allowed.',
      code: 'INVALID_URL'
    });
  }

  try {
    console.log(`[fetch-page] Fetching: ${url}`);
    const pageData = await fetchPageContent(url);
    
    // Map scraper response to API response format
    const response: FetchPageResponse = {
      text: pageData.content,
      title: pageData.title,
      url: pageData.url
    };

    console.log(`[fetch-page] Success: ${url} - Title: "${response.title}"`);
    return res.json(response);
  } catch (error: any) {
    // Log the error with details
    console.error(`[fetch-page] Error fetching ${url}:`, error.message);
    
    // Determine appropriate status code and error message
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return res.status(502).json({ 
        error: `Failed to fetch page: ${url}`,
        details: 'Unable to connect to the server',
        code: 'NETWORK_ERROR'
      });
    }
    
    if (error.code === 'ETIMEDOUT' || error.message.includes('timeout')) {
      return res.status(504).json({ 
        error: `Request timeout while fetching: ${url}`,
        details: 'The server took too long to respond',
        code: 'TIMEOUT'
      });
    }

    if (error.response?.status) {
      return res.status(502).json({ 
        error: `Failed to fetch page: ${url}`,
        details: `Server returned status ${error.response.status}`,
        code: 'HTTP_ERROR'
      });
    }

    // Generic error for parsing or other issues
    return res.status(422).json({ 
      error: 'Unable to parse HTML content',
      details: error.message,
      code: 'PARSE_ERROR'
    });
  }
});

export default router;
