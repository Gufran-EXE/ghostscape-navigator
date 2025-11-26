import axios from 'axios';
import * as cheerio from 'cheerio';

export async function fetchPageContent(url: string) {
  const response = await axios.get(url, {
    headers: {
      'User-Agent': 'Ghostscape Navigator/1.0',
    },
    timeout: 10000,
  });

  const $ = cheerio.load(response.data);
  
  $('script, style, nav, footer, iframe').remove();
  
  const title = $('title').text() || $('h1').first().text();
  const content = $('body').text().trim().replace(/\s+/g, ' ').substring(0, 5000);
  
  return {
    title,
    content,
    url,
  };
}
