import { Component, OnInit } from '@angular/core';
import { PasajeroService } from '../../../services/pasajero.service';
import { PagoPersonalService } from '../../../services/pago-personal.service';
import { RifaService } from '../../../services/rifa.service';
import { GlobalService } from '../../../common/global.service';

@Component({
  selector: 'depositos-list',
  templateUrl: './depositos-list.component.html',
})
export class DepositosListComponent implements OnInit {
  public loading = false;
  public modalLoader = false;
  private depositos: any[] = [];
  public depositosBanco: any[] = [];
  public depositosTarjeta: any[] = [];
  public showModal = false;
  private regSelected: any;
  private regType: string | undefined;
  public modalText = 'Deseas borrar este registro?';
  public modalFinish = false;

  constructor(
    private pasajeroService: PasajeroService,
    private pagoPersonalService: PagoPersonalService,
    public globalService: GlobalService,
    private rifaService: RifaService
  ) {}

  ngOnInit() {
    this.getDepositos();
  }

  getDepositos() {
    this.loading = true;
    this.depositos = [];
    this.depositosBanco = [];
    this.depositosTarjeta = [];
    this.pasajeroService
      .getDepositosTarjetasRegistros()
      .subscribe((res: any) => {
        if (res.status !== 'error') {
          this.depositos = res.data;
        }

        this.depositos = this.depositos.filter((item: any) => {
          const depoMonto = item.dep.depositoMonto;
          const depTipo = item.dep.depositoTipo;
          const talones = item.registros[0];
          const pagosPersonales = item.registros[1];
          let talonesMonto = 0;
          let ppMonto = 0;
          let usadoTotal = 0;

          talones.forEach((element: { Precio: number }) => {
            talonesMonto += element.Precio;
          });

          pagosPersonales.forEach((element: { Monto: number }) => {
            ppMonto += element.Monto;
          });

          usadoTotal = ppMonto + talonesMonto;

          item.usadoTotal = usadoTotal;

          if (depTipo == 'Contado') {
            this.depositosBanco.push(item);
          } else {
            item.dep.depositoFechaAux = new Date(
              item.dep.depositoFecha.date.split('.')[0].replace(/-/g, '\/').replace(/T.+/, '')
            );
            item.tarjeta.FechaTransaccionAux = new Date(
              item.tarjeta.FechaTransaccion.date.split('.')[0].replace(/-/g, '\/').replace(/T.+/, '')
            );
            item.registros[0].forEach((reg:any) => {
              reg.FechaSorteoAux = new Date(
                reg.FechaSorteo.date.split('.')[0].replace(/-/g, '\/').replace(/T.+/, '')
              );
            });

            this.depositosTarjeta.push(item);
          }

          return true;
        });

        this.loading = false;
      });
  }

  compareDate(pDate: { date: Date }) {
    const currDate = new Date();

    return currDate.getTime() < new Date(pDate.date).getTime();
  }

  getModal(reg: any, type: string | undefined) {
    this.regSelected = reg;
    this.regType = type;
    this.showModal = true;
    this.modalFinish = false;
  }

  closeModal() {
    this.showModal = false;
    this.regSelected = '';
    this.modalText = 'Deseas borrar este registro?';
  }

  modalAction() {
    this.modalLoader = true;
    if (this.regType == 'talon') {
      this.rifaService.deletePago(this.regSelected.id).subscribe((res: any) => {
        this.modalLoader = false;
        this.modalFinish = true;

        if (res.status === 'success') {
          this.modalText = 'Registro borrado correctamente.';
          this.getDepositos();
        } else {
          this.modalText =
            'Hubo un problema al borrar el registro, prueba nuevamente o comunicate con '+this.globalService.getMailAddress();
        }
      });
    } else if (this.regType == 'pagoPersonal') {
      this.pagoPersonalService
        .delete(this.regSelected.id)
        .subscribe((res: any) => {
          this.modalLoader = false;
          this.modalFinish = true;

          if (res.status === 'success') {
            this.modalText = 'Registro borrado correctamente.';
            this.getDepositos();
          } else {
            this.modalText =
              'Hubo un problema al borrar el registro, prueba nuevamente o comunicate con '+this.globalService.getMailAddress();
          }
        });
    }
  }
}
