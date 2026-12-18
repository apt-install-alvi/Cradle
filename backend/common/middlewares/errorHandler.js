const ApiResponse = require('../utils/apiResponse');
const httpStatusCodes = require('../constants/httpStatusCodes');

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || httpStatusCodes.INTERNAL_SERVER_ERROR;
  const message = err.message || 'An unexpected error occurred';

  if (statusCode >= 500) {
    console.error(`[Error Handler 500] ${err.stack || err.message}`);
  } else {
    console.warn(`[Client Error ${statusCode}] ${message}`);
  }

  return ApiResponse.error(
    res,
    message,
    statusCode,
    process.env.NODE_ENV === 'development' && statusCode >= 500 ? err.stack : null
  );
};

module.exports = errorHandler;
