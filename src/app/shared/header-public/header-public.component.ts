import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/common/global.service';

@Component({
  selector: 'app-header-public',
  templateUrl: './header-public.component.html',
})
export class HeaderPublicComponent implements OnInit {
  constructor(public globalService: GlobalService) {}

  ngOnInit(): void {}
}
