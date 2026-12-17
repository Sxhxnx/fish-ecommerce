export function errorHandler(error, _req, res, _next) {
  if (error.name === 'ValidationError') return res.status(400).json({ message: Object.values(error.errors).map(item => item.message).join('. ') });
  if (error.name === 'CastError' || error.name === 'SyntaxError') return res.status(400).json({ message: 'Invalid request data' });
  console.error(error);
  return res.status(500).json({ message: 'Database error. Please try again.' });
}
