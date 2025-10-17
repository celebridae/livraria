import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authClassGuard } from './auth-class.guard';

describe('authClassGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authClassGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
