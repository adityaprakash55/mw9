const fs = require('fs');
const path = require('path');

const TEMPLATE_PATH = path.join(process.cwd(), 'src', 'template.html');
let cachedTemplate = null;

function getTemplate() {
  if (!cachedTemplate) {
    cachedTemplate = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  }
  return cachedTemplate;
}

function formatSsrMetadata(now = new Date()) {
  const isoDate = now.toISOString().slice(0, 10);
  const humanDate = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
  return { isoDate, humanDate };
}

function renderPage(now = new Date()) {
  const { isoDate, humanDate } = formatSsrMetadata(now);
  return getTemplate()
    .replaceAll('{{SSR_DATE_ISO}}', isoDate)
    .replaceAll('{{SSR_DATE_HUMAN}}', humanDate);
}

module.exports = { renderPage, formatSsrMetadata };
