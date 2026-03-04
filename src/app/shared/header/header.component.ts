import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';
import { GlobalService } from '../../common/global.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit {
  constructor(
    private userService: UserService,
    public globalService: GlobalService
  ) {}

  ngOnInit(): void {}

  logout() {
    this.userService.logout();
  }
}
