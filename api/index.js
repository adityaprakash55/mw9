const { renderPage } = require('../src/render');

module.exports = function handler(req, res) {
  const html = renderPage(new Date());

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader(
    'X-Robots-Tag',
    'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  );
  res.setHeader('Link', '<https://mathongodiscount.vercel.app/>; rel="canonical"');
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=3600, stale-while-revalidate=86400'
  );
  res.end(html);
};
