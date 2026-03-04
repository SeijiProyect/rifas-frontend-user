import { Component, OnInit, ViewChild } from '@angular/core';

import { RifaService } from '../../../services/rifa.service';
import { Router } from '@angular/router';
import { GlobalService } from '../../../common/global.service';
import { MatAccordion } from '@angular/material/expansion';

@Component({
  selector: 'rifas-list',
  templateUrl: './rifas-list.component.html',
})
export class RifasListComponent implements OnInit {
  public rifas: any;
  public pasajero: any;
  public loading: boolean = false;

  @ViewChild('accordion') Accordion: MatAccordion | undefined;

  constructor(
    private _rifaService: RifaService,
    public globalService: GlobalService,
    public router: Router
  ) {}

  ngOnInit() {
    this.getRifas();
  }

  getRifas() {
    this.loading = true;
    this._rifaService
      .getDetailedRifasByPasajero()
      .subscribe((response: any) => {
        let status = response.status;

        if (status != 'success') {
          status = 'error';
        }

        if (status == 'success') {
          this.rifas = response.data;
          this.rifas.forEach((rifa: any) => {
            rifa.compradorFull = '';
            let comprador: any = '';
            let counter = 0;

            for (let talon of rifa) {
              if (counter === 0) {
                comprador = talon.Nombre;
              }
              if (talon.Nombre == null) {
                comprador = '';
                return;
              } else {
                const auxComprador = talon.Nombre;

                if (auxComprador.trim() !== comprador.trim()) {
                  comprador = '';
                  return;
                }
              }

              counter++;
            }

            if (counter === this.globalService.getCantidadTalones()) {
              rifa.compradorFull = comprador;
            }
          });
        }

        this.loading = false;
      });
  }

  guardarComentario(numero: number, comment: string) {
    console.log(numero);
    console.log(comment);

    let lComment = comment == null ? '' : comment;

    this._rifaService
      .guardarComentario(numero, lComment)
      .subscribe((response: any) => {
        if (response.status == 'success') {
          this.Accordion?.closeAll();
          this.globalService.openSnackBar(
            'Comentario actualizado correctamente.'
          );
        } else {
          this.globalService.openSnackBar('Ha ocurrido un error.');
        }
      });
  }
}
