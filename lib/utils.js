export const sendError = (res, status, message) =>
  res.status(status).json({
    error: message,
    status,
  });

export const isStringValid = (value) =>
  typeof value === "string" && value.trim() !== "";
