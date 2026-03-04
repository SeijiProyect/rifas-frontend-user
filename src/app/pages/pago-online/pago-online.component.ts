// tslint:disable: indent
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { RifaService } from '../../services/rifa.service';
import { GeoPayService } from '../../services/geopay.service';
import { GlobalService } from 'src/app/common/global.service';

// Declaramos las variables para jQuery
declare var jQuery: any;
declare var $: any;

// PRUEBA ACTION SEIJI

@Component({
  selector: 'pago-online',
  templateUrl: './pago-online.component.html',
})
export class PagoOnlineComponent implements OnInit {
  public filterTxt = '';
  public rifas: any;
  public pasajero: any;
  public persona: any;
  public personaName = '';
  public personaLastname = '';
  public comprador = {
    name: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    card: '',
    cardType: '',
  };
  public token: any;
  public department: string = '';
  public ventaId: any;
  public currentScreen: number = 1;
  public totalPagar: number = 0;
  public invalidForm: boolean = false;
  public errorTxt: string = '';
  public loadingGeopay: boolean = false;
  public myRecaptcha: boolean = false;
  public errorPage = false;
  public loading = false;
  public errorPageMessage = '';
  public status = '';
  public currency = 840;
  public totalPagarTest = 0;
  public termsConds = false;
  public asumirRecargo = 'false';
  public showRecargo = false;
  public cuotas = '';
  public cuotasOptions: any = [];
  public selloSelected: any = [];

  constructor(
    private _rifaService: RifaService,
    private _geoPayService: GeoPayService,
    public globalService: GlobalService,
    private route: ActivatedRoute,
    public router: Router
  ) { }

  ngOnInit() {
    this.loading = true;

    this.route.params.subscribe((params) => {
      this.token = params['token'];
      //console.log(" Valor TOKEN: " + this.token); (link de pagos encrypted-link)

      if (isNaN(this.token) || this.token !== undefined || this.token !== '') {
        this._rifaService
          .validateRifaToken(this.token)
          .subscribe((response: any) => {
            this.status = response.status;

            if (this.status != 'success') {
              this.status = 'error';

              if (
                response.message == 'Talones pagos' ||
                response.message == 'Rifas pagas'
              ) {
                this.errorPage = true;
                this.errorPageMessage =
                  'Las rifas no están disponibles, contactate con el vendedor.';
                this.loading = false;
                return;
              }
            }

            let item = response.data;

            if (response.status == 'success') {
              this.ventaId = item.linkData.id;
              this.pasajero = item.linkData.Pasajero;
              this.persona = item.persona;
              this.asumirRecargo = String(item.linkData.AsumirRecargo);
              this.personaName = this.persona.Nombres;
              this.personaName = this.personaName.toLocaleUpperCase();

              this.personaLastname = this.persona.Apellidos;
              this.personaLastname = this.personaLastname.toLocaleUpperCase();

              this.comprador = {
                name: item.linkData.CompradorNombre,
                lastName: item.linkData.CompradorApellido,
                email: item.linkData.CompradorEmail,
                phone: item.linkData.CompradorCelular,
                department: item.linkData.CompradorDepartamento,
                card: '',
                cardType: 'Credito',
              };
              this.rifas = item.talones;

              this.updatePrice();

              item.talones.forEach((rifas: any) => {
                rifas.forEach((talon: any) => {
                  console.log();
                  talon.auxDate = new Date(
                    talon.FechaSorteo.date.split(' ')[0]
                  );
                  // this.totalPagar += talon.Precio;
                });
              });
            }

            this.loading = false;
          }, error => {

            //console.log("RESPUESTA error validate link");
            //console.log(error);
            if(error.error.code == 405){
              this.errorPage = true;
              this.errorPageMessage ='Ya se efectuó el pago.';
              this.loading = false;
              return;
            }

            if(error.error.code == 406){
              this.errorPage = true;
              this.errorPageMessage =
                'El link no es válido.';
              this.loading = false;
              return;
            }
          });
      } else {
        this.router.navigate(['/error']);
      }
    });
  }

  updatePrice() {
    if (this.globalService.isCcee) {
      this.totalPagar = 0;
      this.rifas.forEach((rifa: any) => {
        rifa.forEach((talon: any) => {

          if (this.comprador.cardType == 'Credito') {
            this.totalPagar += 5290;
          } else {
            this.totalPagar += talon.Precio;
          }

          console.log(talon);
        });
      });
    } else if (this.globalService.isDtyt) {
      this.totalPagar = 0;
      this.rifas.forEach((rifa: any) => {
        rifa.forEach((talon: any) => {
          this.totalPagar += talon.Precio;
        });
      });
    }
  }

  validateForm() {
    if (
      this.comprador.name !== '' &&
      this.comprador.name !== undefined &&
      this.comprador.lastName !== '' &&
      this.comprador.lastName !== undefined &&
      this.comprador.email !== '' &&
      this.comprador.email !== undefined &&

      ((this.comprador.phone !== '' &&
        this.comprador.phone !== undefined && this.globalService.askCompradorCelular) || !this.globalService.askCompradorCelular)

      &&

      ((this.comprador.department !== '' &&
        this.comprador.department !== undefined && this.globalService.askCompradorDepartamento) || !this.globalService.askCompradorDepartamento)

      &&

      this.comprador.card !== '' &&
      this.cuotas !== ''
      // this.comprador.department !== undefined &&
      // this.comprador.department !== null &&
      // this.myRecaptcha
    ) {
      if (
        this.globalService.validateEmail(
          this.comprador.email.trim().toLowerCase()
        )
      ) {
        return true;
      } else {
        this.errorTxt = 'Formato de contraseña inválido';
        return false;
      }
    } else {
      this.errorTxt = 'Debes completar todos los campos*';
      return false;
    }
  }

  initPayment() {
    this.loadingGeopay = true;
    this.loading = true;

    if (this.validateForm()) {
      // this.loading = true;
      this.invalidForm = false;
      // let lAmount = 2;
      let lAmount = this.totalPagar;
      let lCompradorName = this.comprador.name;
      let lCompradorLastname = this.comprador.lastName;
      let lCompradorMail = this.comprador.email.trim().toLowerCase();
      let lCompradorPhone = this.comprador.phone;
      let lCompradorDepartment = this.comprador.department;
      let lVentaId = this.ventaId;
      let lCurrency = this.currency;

      // if (lCompradorMail == "camiloalies@gmail.com") {
      // lAmount = 2;
      lAmount = lAmount * 100;
      // }

      if (this.showRecargo) {
        lAmount = lAmount * 1.05;
      }

      this._geoPayService
        .initPayment(
          this.token,
          lAmount,
          lCompradorDepartment,
          lCompradorMail,
          lCompradorName,
          lCompradorLastname,
          lCompradorPhone,
          lVentaId,
          lCurrency,
          this.asumirRecargo,
          this.cuotas,
          this.comprador.card,
          this.comprador.cardType
        )
        .subscribe((response: any) => {
          this.status = response.status;

          if (this.status != 'success') {
            this.status = 'error';
          }

          let item = response.data;
          if (response.status == 'success') {
            console.log("PAGO INIT - PAYMENT");
            console.log(response.data);
            var mapForm = document.createElement('form');
            mapForm.setAttribute('id', 'Div1');
            mapForm.target = '_self';
            mapForm.method = 'POST'; // or "post" if appropriate
            mapForm.action = this.globalService.getGeopayUrl();
            var mapInput = document.createElement('input');
            mapInput.type = 'hidden';
            mapInput.name = 'token';
            mapInput.setAttribute('value', item.token);
            mapForm.appendChild(mapInput);

            document.body.appendChild(mapForm);
            jQuery('#Div1').submit();
          }
        });
    } else {
      this.invalidForm = true;
      this.loading = false;
      this.loadingGeopay = false;
    }
  }

  selloChange() {
    console.log(this.selloSelected);
    this.cuotasOptions = this.selloSelected.cuotas;
    this.comprador.card = this.selloSelected.name;
    this.updateCuotasText();
  }

  cardTypeChange() {
    if (this.comprador.cardType == 'Debito') {
      this.cuotasOptions = [{ name: 1, value: '01' }];
      this.cuotas = '01';
    } else {
      this.cuotasOptions = this.selloSelected.cuotas;
    }

    this.updatePrice();
  }

  updateCuotasText() {
    const lCuotas = +this.cuotas;
    const selectedCard = this.comprador.card;

    this.showRecargo = false;

    if (this.globalService.showAsumirRecargo) {
      if (!this.asumirRecargo || this.asumirRecargo == 'false') {
        if (this.cuotas != '' && selectedCard != '') {
          if (selectedCard == 'Visa' && lCuotas > 10) {
            // this.showRecargo = true;
          }

          // if (selectedCard == 'Oca' && lCuotas > 6) {
          //   this.showRecargo = true;
          // }

          // if (selectedCard == "Master" && lCuotas > 6) {
          //   this.showRecargo = true;
          // }
        }
      }
    }
  }

  onScriptLoad() {
    console.log('Google reCAPTCHA loaded and is ready for use!');
  }

  onScriptError() {
    console.log('Something went long when loading the Google reCAPTCHA');
  }
}
