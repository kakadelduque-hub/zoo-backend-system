module.exports = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Content-Security-Policy', [
    `default-src 'self'`,
    `img-src 'self' data: https://images.unsplash.com`,
    `style-src 'self'`,
    `script-src 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
  ].join('; '));
  next();
};