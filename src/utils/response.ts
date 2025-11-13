// TODO: Best Practice Response loh ya

export const successResponse = <T>(data: T, message = "Success") => ({
  success: true,
  message,
  data,
});

export const errorResponse = (error: string, code = 500) => ({
  success: false,
  message: error,
  code,
});
