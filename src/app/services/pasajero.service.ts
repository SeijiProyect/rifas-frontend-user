import { Injectable } from '@angular/core';
import { HttpClient }	from '@angular/common/http';
import { environment } from '../../environments/environment';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class PasajeroService {
  constructor(private _http: HttpClient, private apiService: ApiService) {}

  getCostosExtrasByPasajero() {
    return this._http.get(environment.url + '/api/costos-extras', {
      headers: this.apiService.authHeader,
    });
  }

  getPasajeroItinerarioByUser() {
    return this._http.get(
      environment.url + '/api/pasajero/get-pasajero-itinerario-by-user',
      { headers: this.apiService.authHeader }
    );
  }

  getDepositosRegistrosListByUser() {
    return this._http.get(
      environment.url + '/api/pasajero/get-depositos-registros-list-by-user',
      { headers: this.apiService.authHeader }
    );
  }

  getDepositosRegistros() {
    return this._http.get(
      environment.url + '/api/pasajero/get-depositos-registros',
      { headers: this.apiService.authHeader }
    );
  }

  getDepositosTarjetasRegistros() {
    return this._http.get(
      environment.url +
        '/api/pasajero/get-depositos-tarjetas-registros-by-user',
      { headers: this.apiService.authHeader }
    );
  }

  getPasajeroByUser() {
    const params = {
      token: this.apiService.token,
    };

    return this._http.post(
      environment.url + '/api/pasajero/get-pasajero-by-user',
      params,
      { headers: this.apiService.authHeader }
    );
  }
}
