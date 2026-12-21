// Every page is built ahead of time as plain HTML (static site).
export const prerender = true;

// Match the WordPress URLs exactly (/about-pdx, not /about-pdx/), so old links and QR codes keep working.
export const trailingSlash = 'never';
