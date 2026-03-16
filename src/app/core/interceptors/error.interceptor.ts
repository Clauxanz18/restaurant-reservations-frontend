import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);
  const auth = inject(AuthService);

  return next(req).pipe(
    catchError(error => {
      if (error.status === 401) {
        auth.logout();
      } else if ([400, 404, 409].includes(error.status)) {
        const message = error.error?.message || 'An error occurred';
        snackBar.open(message, 'Close', { duration: 5000 });
      } else if (error.status >= 500) {
        snackBar.open('Something went wrong. Please try again.', 'Close', { duration: 5000 });
      }
      return throwError(() => error);
    })
  );
};
