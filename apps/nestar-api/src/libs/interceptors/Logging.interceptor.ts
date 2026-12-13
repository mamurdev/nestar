import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger: Logger = new Logger();

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const recordTime = Date.now();
    const requestType = context.getType<GqlContextType>();

    if (requestType === 'http') {
      return next.handle();
    } else if (requestType === 'graphql') {
      // (1) Print request
      const gqlContext = GqlExecutionContext.create(context);
      this.logger.log(`${this.stringify(gqlContext.getContext().req.body)}`, 'Request');

      // (2) Errors handling via GraphQL

      // (3) No errors, giving response below
      return next.handle().pipe(
        tap((data) => {
          const responseTime = Date.now() - recordTime;
          this.logger.log(`${this.stringify(data)} - ${responseTime}ms \n\n`, 'Response');
        }),
      );
    }
    return next.handle();
  }

  private stringify(data: unknown): string {
    return JSON.stringify(data).slice(0, 76);
  }
}
