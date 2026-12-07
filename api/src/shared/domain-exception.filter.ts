import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { DOMAIN_STATUS, DomainError } from "./domain-error";

@Catch()
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse();
    if (exception instanceof DomainError) {
      response.status(DOMAIN_STATUS[exception.code]).json({
        statusCode: DOMAIN_STATUS[exception.code],
        message: exception.message,
      });
      return;
    }
    if (exception instanceof HttpException) {
      const body = exception.getResponse();
      response.status(exception.getStatus()).json(typeof body === "string" ? { message: body } : body);
      return;
    }
    const error = exception instanceof Error ? exception : new Error(String(exception));
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: 500,
      message: error.message,
      detail: error.stack,
    });
  }
}
