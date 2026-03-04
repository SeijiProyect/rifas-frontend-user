import { Component, Input, OnInit } from '@angular/core';
import { ItinerarioPasajero } from 'src/app/models/itinerario-pasajero.model';
import { PasajeroService } from 'src/app/services/pasajero.service';
import { GlobalService } from '../../common/global.service';

@Component({
  selector: 'app-resumen-viaje',
  templateUrl: './resumen-viaje.component.html',
})
export class InternaPasajeroResumenViajeComponent implements OnInit {
  @Input() pasajeroId: any;
  public status = '';
  public costosExtras: any;
  public depositosRegistros: any;
  public itinerarioPasajero: ItinerarioPasajero | undefined;
  public itinerarioPrice: number = 0;
  public itinerarioName: any;
  public costoTotal = 0;
  public loading = false;

  constructor(
    private _pasajeroService: PasajeroService,
    public globalService: GlobalService
  ) {}

  ngOnInit() {
    this.loading = true;

    this._pasajeroService
      .getCostosExtrasByPasajero()
      .subscribe((response: any) => {
        this.status = response.status;

        if (this.status != 'success') {
          this.status = 'error';
        }

        let item = response.data;
        if (response.status == 'success') {
          this.costosExtras = response.data;

          for (let costo of this.costosExtras) {
            this.costoTotal += costo.monto;
          }
        }
      });

    this._pasajeroService
      .getPasajeroItinerarioByUser()
      .subscribe((response: any) => {
        this.status = response.status;

        if (this.status != 'success') {
          this.status = 'error';
        }

        let item = response.data;
        if (response.status == 'success') {
          this.itinerarioPrice = item.itinerario.precio;
          this.itinerarioName = item.itinerario.nombre;
          this.costoTotal += this.itinerarioPrice;

          this._pasajeroService
            .getDepositosRegistrosListByUser()
            .subscribe((response: any) => {
              this.depositosRegistros = response.data;
              this.loading = false;
            });
        }
      });
  }

  getHumanDatePicker(pTimestamp: string | number | Date) {
    let lDate = new Date(pTimestamp).toISOString();
    return lDate;
  }
}
