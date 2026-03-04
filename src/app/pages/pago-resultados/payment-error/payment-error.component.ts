import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GlobalService } from '../../../common/global.service';

@Component({
  selector: 'payment-error',
  templateUrl: './payment-error.component.html',
})
export class PaymentErrorComponent implements OnInit {
  public errorType = 1;

  constructor(
    private activatedRoute: ActivatedRoute,
    public globalService: GlobalService
  ) {}

  ngOnInit() {
    this.activatedRoute.fragment.subscribe((fragment: any) => {
      const urlParams = new URLSearchParams(fragment);

      const type = urlParams.get('type');

      if (type == '5') {
        this.errorType = 5;
      }
    });
  }
}
