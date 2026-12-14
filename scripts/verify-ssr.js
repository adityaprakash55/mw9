const assert = require('assert');
const { renderPage } = require('../src/render');

const html = renderPage(new Date('2026-12-15T12:00:00Z'));

// Verify SSR placeholders were replaced
assert(!html.includes('{{SSR_DATE_ISO}}'), 'SSR_DATE_ISO placeholder was not replaced');
assert(!html.includes('{{SSR_DATE_HUMAN}}'), 'SSR_DATE_HUMAN placeholder was not replaced');
assert(html.includes('2026-12-15'), 'Rendered HTML missing ISO date');
assert(html.includes('December 15, 2026'), 'Rendered HTML missing human date');

// Verify SEO & Coupon essentials
assert(html.includes('MathonGo Coupons'), 'Missing "MathonGo Coupons" keyword');
assert(html.includes('MG27WFX'), 'Missing coupon code MG27WFX');
assert(html.includes('/mathongo-logo.svg'), 'Missing official MathonGo SVG logo');
assert(html.includes('https://mathongodiscount.vercel.app/logo.png'), 'Missing 512x512 logo.png in metadata/schema');
assert(html.includes('"@type": "Organization"'), 'Missing Organization JSON-LD for Google Search logo');

console.log('SSR verification passed! Output size:', html.length, 'bytes');
