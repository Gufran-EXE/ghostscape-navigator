import { Router } from 'express';
import { fetchPageContent } from '../services/scraper.js';

const router = Router();

router.get('/', async (req, res) => {
  const url = req.query.url as string;
  
  if (!url) {
    return res.status(400).json({ error: 'URL parameter required' });
  }

  try {
    const pageData = await fetchPageContent(url);
    res.json(pageData);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
