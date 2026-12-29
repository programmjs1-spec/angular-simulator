import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { tap, finalize } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = Date.now();

  console.log(`HTTP Request: ${req.method} ${req.urlWithParams}`);

  return next(req).pipe(
    tap({
      next: (event) => {
        if (event.type === 4) {
          console.log(
            `HTTP Response: ${req.method} ${req.urlWithParams}`,
            `Status: ${event.status}`
          );
        }
      },
      error: (error: HttpErrorResponse) => {
        console.error(
          `HTTP Error: ${req.method} ${req.urlWithParams}`,
          `Status: ${error.status}`,
          error.message
        );
      }
    }),
    finalize(() => {
      const duration = Date.now() - startTime;

      console.log(
        `HTTP Time: ${req.method} ${req.urlWithParams} — ${duration} ms`
      );
    })
  );
};