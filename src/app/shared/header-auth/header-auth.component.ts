import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/common/global.service';

@Component({
  selector: 'app-header-auth',
  templateUrl: './header-auth.component.html',
})
export class HeaderAuthComponent implements OnInit {
  constructor(public globalService: GlobalService) {}

  ngOnInit(): void {}
}
