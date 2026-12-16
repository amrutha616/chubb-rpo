
import { HttpInterceptorFn } from '@angular/common/http';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  const modifiedReq = req.clone({

    setHeaders: {
      'Content-Type': 'application/json',
      'Custom-Header': 'Angular-Training'
    }

  });

  console.log('Request with Headers:', modifiedReq);

  return next(modifiedReq);

};
