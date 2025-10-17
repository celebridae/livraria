import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  
  private readonly http =  inject(HttpClient);

  isAuth$ = new BehaviorSubject(false);


  login( credentials: { email: string, password: string }  ){
    return this.isAuth$.next(true) 

  }

  logout(  ){
    return this.isAuth$.next(false) 

  }

  getToken( ){
    return "Cesar";
    

  }
}
