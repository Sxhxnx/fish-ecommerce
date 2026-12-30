export function errorHandler(error, _req, res, _next) {
  if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Request body is too large. Maximum size is 100 KB.' });
  if (error.name === 'ValidationError') return res.status(400).json({ message: Object.values(error.errors).map(item => item.message).join('. ') });
  if (error.name === 'CastError' || error.name === 'SyntaxError') return res.status(400).json({ message: 'Invalid request data' });
  console.error(error);
  return res.status(500).json({ message: 'Database error. Please try again.' });
}
