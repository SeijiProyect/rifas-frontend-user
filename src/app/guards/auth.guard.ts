import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiService } from '../services/api.service';
import { UserService } from '../services/user.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate, CanActivateChild {
  constructor(
    private apiService: ApiService,
    private userService: UserService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): any {
    let url: string = state.url;
    let roles: string[] = route.data['roles'];

    return this.userService.tokenValidation().pipe(
      tap((isAuthetincated) => {
        if (!isAuthetincated) {
          this.router.navigateByUrl('/login');
        }
      })
    );

    // if (this.apiService.token != undefined) {
    //   // this.apiService.tokenValidation().subscribe((response) => {
    //   //   let lResponse: any = response;
    //   //   if (lResponse.status == 'success') {
    //   //     // this._authService.identity = JSON.parse(lResponse.data);

    //   //     // this._authService.internalUser = new User(
    //   //     //   this._authService.identity.sub,
    //   //     //   this._authService.identity.name,
    //   //     //   this._authService.identity.role,
    //   //     //   this._authService.identity.email
    //   //     // );

    //   //     if (url == '/login') {
    //   //       this.router.navigate(['/dashboard']);
    //   //     } else {
    //   //       this.router.navigate([url]);
    //   //     }
    //   //   } else {
    //   //     this.userService.logout();
    //   //   }
    //   // });
    // } else if (url == '/login') {
    //   return true;
    // } else {
    //   return false;
    // }
  }
  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    return true;
  }

}
