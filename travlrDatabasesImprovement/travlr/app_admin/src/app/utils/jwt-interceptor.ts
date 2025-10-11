import { Injectable, Provider } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { HttpInterceptor, HTTP_INTERCEPTORS } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/authentication';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  // Annotate class with Injectable to allow it to function as a provider.
  // Implementing HttpInterceptor lets us intercept HTTP requests in the pipeline.

  // Constructor brings AuthenticationService into scope for this interceptor
  constructor(
    private authenticationService: AuthService
  ) {}

  // Method to intercept HTTP requests
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    var isAuthAPI: boolean;

    // console.log('Interceptor::URL' + request.url);

    // Determine if the request is for login or register endpoints
    if (request.url.startsWith('login') || request.url.startsWith('register')) {
      isAuthAPI = true;
    } else {
      isAuthAPI = false;
    }

    // If user is logged in and request is NOT for auth APIs, add JWT header
    if (this.authenticationService.isLoggedIn() && !isAuthAPI) {
      let token = this.authenticationService.getToken();
      // console.log(token);
      const authReq = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(authReq);
    }

    // Otherwise, just pass the request through without modification
    return next.handle(request);
  }
}

export const authInterceptProvider: Provider =
  { provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor, multi: true 
  };
