import { Injectable } from '@angular/core';
import { HttpClient } 					from '@angular/common/http';

import { environment } from '../../environments/environment';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class RifaService {
  constructor(private _http: HttpClient, private apiService: ApiService) {}

  getRifasByPasajero() {
    return this._http.get(environment.url + '/api/talon/get-by-pasajero', {
      headers: this.apiService.authHeader,
    });
  }

  getDetailedRifasByPasajero() {
    return this._http.get(
      environment.url + '/api/talon/get-detailed-by-pasajero',
      { headers: this.apiService.authHeader }
    );
  }

  getRifasToTransferByPasajero() {
    return this._http.get(
      environment.url + '/api/talon/get-rifas-to-transfer',
      { headers: this.apiService.authHeader }
    );
  }

  getRifasParaEntregar() {
    return this._http.get(
      environment.url + '/api/talon/get-rifas-para-entregar',
      { headers: this.apiService.authHeader }
    );
  }

  getRifasARecibir() {
    return this._http.get(environment.url + '/api/talon/get-rifas-a-recibir', {
      headers: this.apiService.authHeader,
    });
  }

  rifaEntregada(num: any) {
    let params = {
      rifas: num,
    };

    return this._http.post(
      environment.url + '/api/talon/rifa-entregada',
      params,
      { headers: this.apiService.authHeader }
    );
  }

  putRifaBolsa(rifas: any) {
    let params = {
      rifas,
    };

    return this._http.post(
      environment.url + '/api/talon/put-rifa-bolsa',
      params,
      { headers: this.apiService.authHeader }
    );
  }
  
  guardarComentario(numero: number, comment:string) {
    let params = {
      numero,
      comment
    };

    return this._http.post(
      environment.url + '/api/talon/guardar-comentario',
      params,
      { headers: this.apiService.authHeader }
    );
  }

  solicitarRifas(rifas: any) {
    let params = {
      rifas,
    };

    return this._http.post(
      environment.url + '/api/talon/solicitar-rifas',
      params,
      { headers: this.apiService.authHeader }
    );
  }

  transferenciaDirecta(rifas: any, mailTransf: string) {
    let params = {
      rifas,
      mailTransf,
    };

    return this._http.post(
      environment.url + '/api/talon/transferencia-directa',
      params,
      { headers: this.apiService.authHeader }
    );
  }

  quitarRifaBolsa(num: any) {
    let params = {
      numeroRifa: num,
    };

    return this._http.post(
      environment.url + '/api/talon/quitar-rifa-bolsa',
      params,
      { headers: this.apiService.authHeader }
    );
  }

  getBolsa() {
    return this._http.get(environment.url + '/api/talon/get-bolsa', {
      headers: this.apiService.authHeader,
    });
  }

  getBolsaByPasajero() {
    return this._http.get(
      environment.url + '/api/talon/get-bolsa-by-pasajero',
      { headers: this.apiService.authHeader }
    );
  }

  registerTalones(
    pComprador: {
      Nombre: string;
      Apellido: string;
      Email: string;
      Celular: string;
      Departamento: string;
    },
    pTalones: any[],
    pDepositoId: any
  ) {
    let params = {
      comprador: pComprador,
      talones: pTalones,
      deposito_id: pDepositoId,
    };

    return this._http.post(
      environment.url + '/api/talon/register-talones',
      params,
      { headers: this.apiService.authHeader }
    );
  }

  // search(pFilterTxt: string) {
  //   let json = {
  //     filter_txt: pFilterTxt,
  //   };

  //   let params =
  //     "authorization=" +
  //     this.apiService.token +
  //     "&json=" +
  //     JSON.stringify(json);
  //   let headers = new HttpHeaders({
  //     "Content-Type": "application/x-www-form-urlencoded",
  //   });

  //   return this._http.post(environment.url + "/talon/search", params, {
  //     headers: headers,
  //   });
  // }

  // entregaRifas(pDesde: any, pHasta: any, pPasId: any) {
  //   let json = {
  //     talon_desde: pDesde,
  //     talon_hasta: pHasta,
  //     itinerario_pasajero_id: pPasId,
  //   };

  //   let params =
  //     "authorization=" +
  //     this.apiService.token +
  //     "&json=" +
  //     JSON.stringify(json);
  //   let headers = new HttpHeaders({
  //     "Content-Type": "application/x-www-form-urlencoded",
  //   });

  //   return this._http.post(environment.url + "/talon/entrega-rifas", params, {
  //     headers: headers,
  //   });
  // }

  getLinkPago(pData: any) {
    let params = pData;

    return this._http.post(
      environment.url + '/api/talon/generate-link',
      params,
      { headers: this.apiService.authHeader }
    );
  }

  validateRifaToken(pToken: any) {
    let params = {
      token: pToken,
    };

    return this._http.post(environment.url + '/talon/validate-link', params, {
      headers: this.apiService.commonHeader,
    });
  }

  uploadImage(formData: any) {
    return this._http.post(
      environment.url + '/upload-image/aeropuertos',
      formData
    );
  }

  deletePago(pId: any) {
    let params = {
      talon_id: pId,
    };

    return this._http.post(environment.url + '/api/talon/delete-pago', params, {
      headers: this.apiService.authHeader,
    });
  }
}
