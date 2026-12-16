
import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

  // Capture request start time
  const startTime = Date.now();

  // Forward the HTTP request
  return next(req).pipe(

    // Capture the response
    tap(event => {

      if (event instanceof HttpResponse) {

        // Capture response time
        const endTime = Date.now();

        // Calculate execution time
        const executionTime = endTime - startTime;

        // Extract only the URL path
        const url = new URL(req.url, 'http://localhost').pathname;

        // Display output
        console.log(
          `${req.method} ${url} completed in ${executionTime} ms`
        );
      }

    })

  );
};
