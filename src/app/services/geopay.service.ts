import { Injectable } from '@angular/core';
import { HttpClient } 					from '@angular/common/http';
import { ApiService } from './api.service';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GeoPayService {
  constructor(private _http: HttpClient, private apiService: ApiService) {}

  echoTest(pToken: any) {
    let params = {
      token: pToken,
    };

    return this._http.post(environment.url + '/geopay/echo-test', params, {
      headers: this.apiService.commonHeader,
    });
  }

  // getPaymentURL(pToken: string) {
  //   let json = {
  //     token: pToken,
  //   };

  //   let params = "token=" + pToken;
  //   let headers = new HttpHeaders({
  //     "Content-Type": "application/x-www-form-urlencoded",
  //   });

  //   return this._http.post(
  //     "https://geopaytest.geocom.com.uy:8099/geoswitchService/rest/process/requestPayment",
  //     params,
  //     { headers: headers }
  //   );
  // }

  initPayment(
    pToken: any,
    pAmount: number,
    pDepartment: string,
    pEmail: string,
    pFName: string,
    pLName: string,
    pMobile: string,
    pVentaID: any,
    pCurrency: number,
    pAsumirRecargo: string,
    pCuotas: string,
    pCard: string,
    pCardType = ''
  ) {
    let params = {
      token: pToken,
      amount: pAmount,
      client_department: pDepartment,
      client_email: pEmail,
      client_fname: pFName,
      client_lname: pLName,
      client_mobile: pMobile,
      venta_id: pVentaID,
      currency: pCurrency,
      asumir_recargo: pAsumirRecargo,
      cuotas: pCuotas,
      tarjeta: pCard,
      tipo_tarjeta: pCardType
    };

    return this._http.post(environment.url + '/geopay/init-payment', params, {
      headers: this.apiService.commonHeader,
    });
  }

  // externalPayment(
  //   pToken: any,
  //   pAmount: any,
  //   pDepartment: any,
  //   pEmail: any,
  //   pFName: any,
  //   pLName: any,
  //   pMobile: any,
  //   pVentaID: any
  // ) {
  //   let json = {
  //     token: pToken,
  //     amount: pAmount,
  //     client_department: pDepartment,
  //     client_email: pEmail,
  //     client_fname: pFName,
  //     client_lname: pLName,
  //     client_mobile: pMobile,
  //     venta_id: pVentaID,
  //   };

  //   let params =
  //     "authorization=" +
  //     this.apiService.token +
  //     "&json=" +
  //     JSON.stringify(json);
  //   let headers = new HttpHeaders({
  //     "Content-Type": "application/x-www-form-urlencoded",
  //   });

  //   return this._http.post(environment.url + "/geopay/init-payment", params, {
  //     headers: headers,
  //   });
  // }
}
