import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { getDriverErrorCode } from '../utils';
import { EntityNotFoundError, QueryFailedError } from 'typeorm';

interface ResolvedError {
  status: HttpStatus;
  message: string;
  errors?: string[] | null;
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();

    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { status, message, errors } = this.resolve(exception);

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        `${request.method} ${request.url} -> ${status}`,
        exception instanceof Error ? exception.stack : undefined,
      );
    }

    response.status(status).json({
      success: false,
      message,
      errors: errors ?? null,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }

  private resolve(exception: unknown): ResolvedError {
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();

      if (typeof body === 'string') {
        return {
          status,
          message: body,
        };
      }

      const { message } = body as {
        message?: string | string[];
      };

      return {
        status,
        message: Array.isArray(message)
          ? 'Validation failed'
          : (message ?? exception.message),
        errors: Array.isArray(message) ? message : null,
      };
    }

    if (exception instanceof EntityNotFoundError) {
      return {
        status: HttpStatus.NOT_FOUND,
        message: 'The requested resource was not found.',
      };
    }

    if (exception instanceof QueryFailedError) {
      const code = getDriverErrorCode(exception);

      switch (code) {
        case 'ER_DUP_ENTRY':
          return {
            status: HttpStatus.CONFLICT,
            message: 'A record with this value already exists.',
          };

        case 'ER_ROW_IS_REFERENCED':
        case 'ER_ROW_IS_REFERENCED_2':
          return {
            status: HttpStatus.CONFLICT,
            message:
              'This record is still referenced by other data and cannot be deleted.',
          };

        case 'ER_NO_REFERENCED_ROW_2':
          return {
            status: HttpStatus.BAD_REQUEST,
            message: 'One of the referenced ids does not exist.',
          };

        default:
          return {
            status: HttpStatus.BAD_REQUEST,
            message: 'Database exception occurred.',
          };
      }
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error.',
    };
  }
}
