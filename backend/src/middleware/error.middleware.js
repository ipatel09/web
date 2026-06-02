const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  console.error(`[${statusCode}] ${message}`, err.stack || '');

  res.status(statusCode).json({
    success: false,
    error: {
      code: statusCode === 400 ? 'VALIDATION_ERROR' : 'SERVER_ERROR',
      message,
      details: err.details || [],
    },
  });
};

export default errorHandler;
