export function errorHandler(err, req, res, next) {
    console.error(err);
  
    // OpenAI API errors
    if (err?.status && err?.error) {
      return res.status(err.status).json({
        error: err.error.message || 'OpenAI API error',
      });
    }
  
    res.status(500).json({ error: 'Internal server error' });
  }