import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import httpStatus from 'http-status';
import config from '@/config/config';
import logger from '@/config/logger';
import ApiError from '@/utils/error';

export const errorConverter = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let error = err;

  if (!(error instanceof ApiError)) {
    const statusCode =
      error instanceof mongoose.Error || (typeof error === 'object' && error && 'statusCode' in error)
        ? httpStatus.BAD_REQUEST
        : httpStatus.INTERNAL_SERVER_ERROR;

    const message =
      typeof error === 'object' && error && 'message' in error && typeof error.message === 'string'
        ? error.message
        : httpStatus[statusCode];

    error = new ApiError(statusCode, message, false, (error as any).stack);
  }

  next(error);
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (
  err: ApiError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let { statusCode, message } = err;

  if (config.environment === 'production' && !err.isOperational) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR;
    message = httpStatus[httpStatus.INTERNAL_SERVER_ERROR] as string;
  }

  res.locals.errorMessage = err.message;

  const response: Record<string, unknown> = {
    code: statusCode,
    message,
    ...(config.environment === 'development' && { stack: err.stack }),
  };

  if (config.environment === 'development') {
    logger.error(err);
  }

  res.status(statusCode).send(response);
};
