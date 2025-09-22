/**
 * Formats Zod validation errors into user-friendly messages
 * @param {Array} errors - Array of Zod error objects
 * @returns {Object} Formatted error response
 */
export const formatValidationErrors = (errors) => {
  const formattedErrors = {};
  errors.forEach(error => {
    const field = error.path[0];
    const message = getFieldErrorMessage(field, error.code, error.received, error.expected);
    formattedErrors[field] = message;
  });

  return {
    success: false,
    message: "Validation failed",
    errors: formattedErrors,
    details: `${Object.keys(formattedErrors).length} field(s) have validation errors`
  };
};

/**
 * Get user-friendly error message for a specific field
 * @param {string} field - Field name
 * @param {string} code - Error code
 * @param {any} received - Received value type
 * @param {any} expected - Expected value type
 * @returns {string} User-friendly error message
 */
const getFieldErrorMessage = (field, code, received, expected) => {
  const fieldNames = {
    firstName: "First name",
    lastName: "Last name", 
    email: "Email address",
    password: "Password"
  };

  const fieldName = fieldNames[field] || field;

  switch (code) {
    case 'invalid_type':
      if (received === 'undefined') {
        return `${fieldName} is required`;
      }
      return `${fieldName} must be a ${expected}`;
    
    case 'too_small':
      if (field === 'password') {
        return `${fieldName} must be at least 3 characters long`;
      }
      return `${fieldName} is required and cannot be empty`;
    
    case 'too_big':
      if (field === 'password') {
        return `${fieldName} must be no more than 20 characters long`;
      }
      return `${fieldName} is too long`;
    
    case 'invalid_string':
      if (field === 'email') {
        return `Please enter a valid email address`;
      }
      return `${fieldName} format is invalid`;
    
    default:
      return `${fieldName} is invalid`;
  }
};
