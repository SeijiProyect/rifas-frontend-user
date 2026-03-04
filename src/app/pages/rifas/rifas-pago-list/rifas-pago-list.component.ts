import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { RifaService } from '../../../services/rifa.service';
import { UserService } from '../../../services/user.service';
import { PasajeroService } from '../../../services/pasajero.service';
import { GlobalService } from '../../../common/global.service';

@Component({
  selector: 'app-rifas-pago-list',
  templateUrl: './rifas-pago-list.component.html',
})
export class RifasPagoListComponent implements OnInit {
  public filterTxt: string = '';
  public errorTxt: string = '';
  public rifas: any;
  public persona: any;
  public pasajeroId: any;
  public pasajeroName: any;
  public pasajeroLastName: any;
  public currentScreen = 1;
  public selectedCount = 0;
  public selectedRifas = {
    totalPagar: 0,
    rifas: Array(),
  };
  public comprador = {
    Nombre: '',
    Apellido: '',
    Email: '',
    Celular: '',
    Departamento: '',
  };
  public invalidForm: boolean = false;
  public invalidRifas: boolean = false;
  public loading: boolean = false;
  public asumirRecargo = 'false';
  public status: string | undefined;

  public pagoLink = '';

  constructor(
    private rifaService: RifaService,
    public userService: UserService,
    public pasajeroService: PasajeroService,
    public globalService: GlobalService,
    public router: Router
  ) {}

  async ngOnInit() {
    await this.pasajeroService
      .getPasajeroByUser()
      .subscribe((response: any) => {
        this.persona = response.data.persona;
        this.pasajeroName = this.persona.name;
        this.pasajeroLastName = this.persona.lastName;
        this.pasajeroId = response.data.pasajeroId;
        this.loading = false;
        this.getRifas();
      });
  }

  logout() {
    this.userService.logout();
  }

  updateRifasToPay() {
    this.selectedRifas.totalPagar = 0;
    this.selectedRifas.rifas = Array();

    this.rifas.forEach((talones: any) => {
      let i = 1;
      let lRifa = {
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

  nextScreen() {
    this.invalidRifas = false;
    if (this.currentScreen == 1) {
      if (!this.updateRifasToPay()) {
        this.invalidRifas = true;
        return;
      }
    }
    if (this.currentScreen < 3) {
      this.currentScreen += 1;
    }

    if (this.currentScreen === 2) {
      this.updateRifasToPay();
    }
  }

  selectTalonSingle(talon: any) {
    if (this.globalService.single) {
      this.selectTalon(talon);
    }
  }

  selectTalon(talon: any) {
    if (talon.Estado === 'Pendiente de Pago') {
      if (talon.selected === undefined) {
        talon.selected = true;
        this.selectedCount++;
      } else if (talon.selected) {
        talon.selected = false;
        this.selectedCount--;
      } else if (!talon.selected) {
        talon.selected = true;
        this.selectedCount++;
      }
    }
  }

  previousScreen() {
    if (this.currentScreen === 2) {
      this.currentScreen = 1;
    }
  }

  getRifas() {
    this.loading = true;
    this.rifaService.getRifasByPasajero().subscribe((response: any) => {
      this.status = response.status;

      if (this.status != 'success') {
        this.status = 'error';
      }

      if (response.status == 'success') {
        this.rifas = response.data.filter((rifas: any) => {
          let flag = false;
          rifas.forEach((talon: any) => {
            if (talon.Estado === 'Pendiente de Pago') {
              flag = true;
            }
          });

          return flag;
        });
      }

      this.loading = false;
    });
  }

  validateForm() {
    if (
      ((this.comprador.Nombre != '' && this.comprador.Nombre != undefined) ||
        !this.globalService.askCompradorNombre) &&
      ((this.comprador.Apellido != '' &&
        this.comprador.Apellido != undefined) ||
        !this.globalService.askCompradorNombre) &&
      this.comprador.Email != '' &&
      this.comprador.Email != undefined &&
      ((this.comprador.Celular != '' && this.comprador.Celular != undefined) ||
        !this.globalService.askCompradorCelular)
    ) {
      if (
        this.globalService.validateEmail(
          this.comprador.Email.trim().toLowerCase()
        )
      ) {
        return true;
      } else {
        this.errorTxt = 'Formato de email inválido';
        return false;
      }
    } else {
      this.errorTxt = 'Debes completar todos los campos*';
      return false;
    }
  }

  generateLink() {
    if (this.validateForm()) {
      this.loading = true;
      this.invalidForm = false;
      let lItipasId = this.pasajeroId;
      let lNombre = this.comprador.Nombre;
      let lApellido = this.comprador.Apellido;
      let lEmail = (this.comprador.Email =
        this.comprador.Email.trim().toLowerCase());
      let lCelular = this.comprador.Celular;
      let lCompradorDepartment = this.comprador.Departamento;
      let lTalones = Array();
      let lStatus = 'Pendiente de pago';

      this.selectedRifas.rifas.forEach((rif) => {
        rif.item.talones.forEach((tal: any) => {
          lTalones.push(tal.id);
        });
      });

      let request = {
        Nombre: lNombre,
        Apellido: lApellido,
        Email: lEmail,
        Celular: lCelular,
        Departamento: lCompradorDepartment,
        talones: lTalones,
        status: lStatus,
        asumirRecargo: this.asumirRecargo,
      };

      this.rifaService.getLinkPago(request).subscribe((response: any) => {
        this.status = response.status;
  
        if (this.status != 'success') {
          this.status = 'error';
        }
  
        if (response.status == 'success') {
          this.currentScreen = 3;
          this.loading = false;
          this.pagoLink = this.globalService.getLinkUrl() + response.data;
        }
      });
    } else {
      this.invalidForm = true;
    }
  }

  volverAEnviar() {
    window.location.reload();
  }

  // getTalones() {
  //   if (this.filterTxt != "") {
  //     this.loading = true;
  //     this.rifaService.search(this.filterTxt).subscribe((response: any) => {
  //       this.status = response.status;

  //       if (this.status != "success") {
  //         this.status = "error";
  //         this.router.navigate(["/dashboard/pasajeros"]);
  //       }

  //       if (this.status == "success") {
  //         this.loading = false;

  //         this.rifas = response.data;
  //       }
  //     });
  //   }
  // }
}
