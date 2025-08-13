// Response formatting utilities
const successResponse = (data, message = 'Thành công') => {
  return {
    success: true,
    message,
    data
  };
};

const errorResponse = (message, error = null) => {
  const response = {
    success: false,
    message
  };
  
  if (error) {
    response.error = error;
  }
  
  return response;
};

const paginationResponse = (data, pagination) => {
  return {
    success: true,
    data,
    pagination
  };
};

module.exports = {
  successResponse,
  errorResponse,
  paginationResponse
};
