import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/common/global.service';
import { PasajeroService } from '../../../services/pasajero.service';
import { RifaService } from '../../../services/rifa.service';

@Component({
  selector: 'app-pago-contado',
  templateUrl: './pago-contado.component.html',
})
export class PagoContadoComponent implements OnInit {
  private itinerarioPasajeroId: number | undefined;
  public loading = false;
  public depositos: any[] = [];
  private selectedDeposito: any;
  public currentScreen = 1;
  public rifas: any[] = [];
  public errorTxt = '';
  public invalidForm = false;
  public invalidRifas = false;
  public selectedCount = 0;
  public comprador = {
    Nombre: '',
    Apellido: '',
    Email: '',
    Celular: '',
    Departamento: '',
  };
  public selectedRifas = {
    totalPagar: 0,
    rifas: Array(),
  };
  public selectedAmount = 0;
  public finalResult = false;

  constructor(
    private pasajeroService: PasajeroService,
    public globalService: GlobalService,
    private rifaService: RifaService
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

          if (depoMonto > usadoTotal && depoMonto - usadoTotal >= 20) {
            return true;
          } else {
            return false;
          }
        }
      });

      this.loading = false;
      this.getRifas();
    });
  }

  selectDeposito(pDeposito: any) {
    this.selectedDeposito = pDeposito;
    this.selectedAmount = pDeposito.dep.Monto - pDeposito.usadoTotal;
    this.currentScreen = 2;

  }

  volver() {
    if (this.currentScreen == 2) {
      this.selectedRifas = {
        totalPagar: 0,
        rifas: Array(),
      };

      this.rifas.forEach((rifa) => {
        rifa.forEach((talon: any) => {
          if (talon.selected != undefined) {
            talon.selected = false;
          }
        });
      });
    }

    this.currentScreen--;
  }

  nextScreen() {
    if (this.currentScreen == 2) {
      if (this.validateForm()) {
        this.currentScreen = 3;
      }
    } else if (this.currentScreen == 3) {
      this.invalidRifas = !this.updateRifasToPay();

      if (!this.invalidRifas) {
        this.currentScreen = 4;
      }
    } else if (this.currentScreen == 4) {
      let talonesIds: any[] = [];

      this.selectedRifas.rifas.forEach((rifa) => {
        let rifaItem = rifa.item;

        rifaItem.talones.forEach((talon: any) => {
          talonesIds.push(talon.id);
        });
      });
      this.rifaService
        .registerTalones(
          this.comprador,
          talonesIds,
          this.selectedDeposito?.dep.id
        )
        .subscribe((res: any) => {
          if (res.status === 'success') {
            this.finalResult = true;
          } else {
            this.finalResult = false;
          }

          this.currentScreen = 5;
        });
    }
  }

  validateForm() {
    this.invalidForm = false;

    if (
      ((this.comprador.Nombre != '' &&
      this.comprador.Nombre != undefined) || !this.globalService.askCompradorNombre) &&
      ((this.comprador.Apellido != '' &&
      this.comprador.Apellido != undefined) || !this.globalService.askCompradorNombre) &&
      ((this.comprador.Email != '' &&
      this.comprador.Email != undefined) || !this.globalService.askCompradorEmail) &&
      ((this.comprador.Celular != '' &&
      this.comprador.Celular != undefined) || !this.globalService.askCompradorCelular)
    ) {
      if (this.globalService.validateEmail(this.comprador.Email.trim().toLowerCase())) {
        return true;
      } else if (!this.globalService.askCompradorEmail) {
        return true;
      } else {
        this.errorTxt = 'Formato de email inválido';
        this.invalidForm = true;
        return false;
      }
    } else {
      this.errorTxt = 'Debes completar todos los campos*';
      this.invalidForm = true;
      return false;
    }
  }

  getRifas() {
    this.rifaService.getRifasByPasajero().subscribe((response: any) => {
      // this.status = response.status;

      // if (this.status != "success") {
      //   this.status = "error";
      // }

      if (response.status == 'success') {
        this.rifas = response.data.filter((rifas: any[]) => {
          let flag = false;
          rifas.forEach((talon) => {
            if (talon.Estado === 'Pendiente de Pago') {
              flag = true;
            }
          });

          return flag;
        });
      }
    });
  }

  selectTalonSingle( talon:any ) {
    if ( this.globalService.single ) {
      this.selectTalon(talon);
    }
  }

  selectTalon(talon: any) {
    if (this.selectedAmount >= talon.Precio || talon.selected == true) {
      if (talon.Estado === 'Pendiente de Pago') {
        if (talon.selected == undefined) {
          talon.selected = true;
          this.selectedAmount -= talon.Precio;
          this.selectedCount++;
        } else if (talon.selected) {
          talon.selected = false;
          this.selectedAmount += talon.Precio;
          this.selectedCount--;
        } else if (!talon.selected) {
          talon.selected = true;
          this.selectedAmount -= talon.Precio;
          this.selectedCount++;
        }
      }
    }
  }

  updateRifasToPay() {
    this.selectedRifas.totalPagar = 0;
    this.selectedRifas.rifas = Array();

    this.rifas.forEach((talones) => {
      let i = 1;
      const lRifa = {
        item: { talones: Array(), sorteoNumero: 0 },
        numeroRifa: '',
      };
      let lFlag = false;
      talones.forEach((talon: any) => {
        if (talon.selected) {
          talon.sorteoNumero = talon.SorteoNumero;
          lRifa.numeroRifa = talon.Numero;
          lRifa.item.talones.push(talon);
          lFlag = true;
          this.selectedRifas.totalPagar += talon.Precio;
        }
        i++;
      });

      if (lFlag) {
        this.selectedRifas.rifas.push(lRifa);
      }
    });

    if (this.selectedRifas.rifas.length > 0) {
      return true;
    } else {
      return false;
    }
  }
}
