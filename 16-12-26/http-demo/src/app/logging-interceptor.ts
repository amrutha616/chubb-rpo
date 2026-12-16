
import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Outgoing Request:', req);

  return next(req).pipe(

    tap({
      next: (event) => {
        console.log('Response Received:', event);
      },

      error: (err) => {
        console.log('Request Failed:', err);
      }
    })

  );

};
