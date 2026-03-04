import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
import { PasajeroService } from 'src/app/services/pasajero.service';
import { PagoPersonalService } from '../../../services/pago-personal.service';
import { GlobalService } from '../../../common/global.service';

@Component({
  selector: 'default',
  templateUrl: './pago-personal.component.html',
})
export class PagoPersonalComponent implements OnInit {
  private itinerarioPasajeroId: number | undefined | null;
  public loading = false;
  public depositos: any[] = [];
  public selectedDeposito: any;
  public currentScreen = 1;
  public errorTxt = '';
  public invalidForm = false;
  public selectedAmount = 0;
  public monto: number = 0;
  public finalResult = false;
  public showConfirmar = true;

  constructor(
    private pasajeroService: PasajeroService,
    private pagoPersonalService: PagoPersonalService,
    public globalService: GlobalService
  ) {}

  ngOnInit() {
    this.loading = true;
    this.pasajeroService.getDepositosRegistros().subscribe((res: any) => {
      if (res.status !== 'error') {
        this.depositos = res.data;
      }

      this.depositos = this.depositos.filter((item: any) => {
        if (item.dep.Tipo == 'Contado') {
          const depoMonto = item.dep.Monto;
          const talones = item.registros[0];
          const pagosPersonales = item.registros[1];
          let talonesMonto = 0;
          let ppMonto = 0;
          let usadoTotal = 0;

          talones.forEach((element: any) => {
            talonesMonto += element.Precio;
          });

          pagosPersonales.forEach((element: any) => {
            ppMonto += element.Monto;
          });

          usadoTotal = ppMonto + talonesMonto;

          item.usadoTotal = usadoTotal;

          if (depoMonto > usadoTotal) {
            return true;
          } else {
            return false;
          }
        }
      });

      this.loading = false;
    });
  }

  selectDeposito(pDeposito: any) {
    this.selectedDeposito = pDeposito;
    this.selectedAmount = pDeposito.dep.Monto - pDeposito.usadoTotal;
    this.currentScreen = 2;
  }

  nextScreen() {
    this.invalidForm = false;

    if (this.currentScreen == 2) {
      if (!isNaN(this.monto) && this.monto > 0) {
        if (this.selectedAmount < this.monto) {
          this.errorTxt =
            'El monto excede lo disponible del depósito seleccionado.';
          this.invalidForm = true;
        } else {
          this.currentScreen = 3;
        }
      } else {
        this.errorTxt = 'Debes ingresar el monto.';
        this.invalidForm = true;
      }
    } else if (this.currentScreen === 3) {
      this.showConfirmar = false;

      this.pagoPersonalService
        .create(this.monto, this.selectedDeposito.dep.id)
        .subscribe((res: any) => {
          if (res.status === 'success') {
            this.finalResult = true;
          } else {
            this.finalResult = false;
          }

          this.currentScreen = 4;
        });
    }
  }

  volver() {
    if (this.currentScreen === 2) {
      this.monto = 0;
    }

    this.currentScreen--;
  }
}
