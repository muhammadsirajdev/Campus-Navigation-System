// Central error handler: every failure leaves the API as { error: message }
module.exports = (err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid ${err.path}` });
  }
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ error: message });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: `${Object.keys(err.keyValue)[0]} already exists` });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
};
