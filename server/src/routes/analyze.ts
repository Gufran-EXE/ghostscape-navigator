import { Router } from 'express';
import { analyzeContent } from '../services/ai.js';

const router = Router();

router.post('/', async (req, res) => {
  const { content, url } = req.body;
  
  if (!content) {
    return res.status(400).json({ error: 'Content required' });
  }

  try {
    const analysis = await analyzeContent(content, url);
    res.json(analysis);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
