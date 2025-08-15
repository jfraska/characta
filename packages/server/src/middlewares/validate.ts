import { Request, Response, NextFunction } from 'express';
import Joi, { ValidationError } from 'joi';
import httpStatus from 'http-status';
import pick from '@/utils/pick';
import ApiError from '@/utils/error';

type SchemaParts = 'params' | 'query' | 'body';

interface SchemaObject {
  params?: Joi.ObjectSchema;
  query?: Joi.ObjectSchema;
  body?: Joi.ObjectSchema;
}

const validate = (schema: SchemaObject) => (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const validSchema = pick(schema, ['params', 'query', 'body'] as SchemaParts[]);
  const object = pick(req, Object.keys(validSchema) as SchemaParts[]);
  const { value, error }: { value: any; error?: ValidationError } = Joi.compile(validSchema)
    .prefs({ errors: { label: 'key' }, abortEarly: false })
    .validate(object);

  if (error) {
    const errorMessage = error.details.map((d) => d.message).join(', ');
    return next(new ApiError(httpStatus.BAD_REQUEST, errorMessage));
  }

  Object.assign(req, value);
  return next();
};

export default validate;
