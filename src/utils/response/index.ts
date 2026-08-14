export function successResponse<T>(data: T, meta?: Record<string, unknown>) {
  return {
    success: true,
    data,
    ...(meta ? { meta } : {}),
  };
}

export function errorResponse(error: string, meta?: Record<string, unknown>) {
  return {
    success: false,
    error,
    ...(meta ? { meta } : {}),
  };
}
