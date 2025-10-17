import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { inject } from '@angular/core';
import { isAuth } from '../function/is-auth';
import { map } from 'rxjs';

export const authClassGuard: CanActivateFn = (  ) => {
  //return true;

  const isAuth$ = isAuth();
    const router = inject(Router);
    return isAuth$.pipe( map( isAuth => isAuth || router.createUrlTree(['/login'])) )

};
