import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ApiService } from './api.service';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PagoPersonalService {
  constructor(private _http: HttpClient, private apiService: ApiService) {}

  create(pMonto: number, pDepositoId: any) {
    let params = {
      monto: pMonto,
      deposito_id: pDepositoId,
    };

    return this._http.post(environment.url + '/api/pago-personal/new', params, {
      headers: this.apiService.authHeader,
    });
  }

  delete(pId: any) {
    let params = {
      pagoPersonal_id: pId,
    };

    return this._http.post(
      environment.url + '/api/pago-personal/delete',
      params,
      { headers: this.apiService.authHeader }
    );
  }
}
