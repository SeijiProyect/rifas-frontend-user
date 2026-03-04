import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  // CONFIG
  private geopayUrl =
    'https://geopay.geocom.com.uy/geopay-ui/services/payments/requestPayment';
  // private geopayUrl = 'https://geopaytest.geocom.com.uy:9443/geopay-ui/services/payments/requestPayment';

  // Config dTyT
  private configName = 'dtyt';
  private logoRifasUrl = '/assets/imgs/rifa.svg';
  private logoUrl = '/assets/imgs/logo.svg';
  private talonType = 'multi';
  private showResumen = true;
  private askDebitoCredito = false;
  private cantidadTalones = 5;
  private depositosBancariosTab = true;
  private asumirRecargo = true;
  private costoTalon = 20;
  private manualUrl = '/assets/pdf/manual.pdf';
  private mailAddress = 'rifas@detoqueytoque.com';
  private comprador = {
    Nombre: true,
    Email: true,
    Celular: true,
    Departamento: true,
  };
  private moneda = 'USD';
  private tokenName = 'token-rifas-dtyt';
  private linkUrl = environment.url_link_pago;
  private sellos = [
    {
      name: 'Visa',
      cuotas: [
        { name: 1, value: '01' },
        { name: 2, value: '02' },
        { name: 3, value: '03' },
        { name: 4, value: '04' },
        { name: 5, value: '05' },
        { name: 6, value: '06' },
        { name: 7, value: '07' },
        { name: 8, value: '08' },
        { name: 9, value: '09' },
        { name: 10, value: '10' },
        { name: 11, value: '11' },
        { name: 12, value: '12' },
      ],
    },
    {
      name: 'Oca',
      cuotas: [
        { name: 1, value: '01' },
        { name: 2, value: '02' },
        { name: 3, value: '03' },
        { name: 4, value: '04' },
        { name: 5, value: '05' },
        { name: 6, value: '06' },
        { name: 7, value: '07' },
        { name: 8, value: '08' },
        { name: 9, value: '09' },
        { name: 10, value: '10' },
        { name: 11, value: '11' },
        { name: 12, value: '12' },
      ],
    },
    {
      name: 'Master',
      cuotas: [
        { name: 1, value: '01' },
        { name: 2, value: '02' },
        { name: 3, value: '03' },
        { name: 4, value: '04' },
        { name: 5, value: '05' },
        { name: 6, value: '06' },
        { name: 7, value: '07' },
        { name: 8, value: '08' },
        { name: 9, value: '09' },
        { name: 10, value: '10' },
        { name: 11, value: '11' },
        { name: 12, value: '12' },
      ],
    },
  ];
  // END Config dTyT

  // Config CCEE
  // private configName = 'ccee';
  // private logoRifasUrl = '/assets/imgs/logo-ccee.svg';
  // private logoUrl = '';
  // private talonType = 'single';
  // private showResumen = false;
  // private askDebitoCredito = true;
  // private cantidadTalones = 1;
  // private asumirRecargo = false;
  // private depositosBancariosTab = false;
  // private costoTalon = 4990;
  // private mailAddress = 'info@rifasgv23.com';
  // private manualUrl = '/assets/docs/ManualRifas_Vendedor.pdf';
  // private comprador = {
  //   Nombre: true,
  //   Email: false,
  //   Celular: false,
  //   Departamento: false,
  // };
  // private moneda = '$';
  // private tokenName = 'token-rifas-ccee';
  // private linkUrl = 'https://rifasgv23.com/pago/';
  // private sellos = [
  //   {
  //     name: 'American Express',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //       { name: 10, value: '10' },
  //     ],
  //   },
  //   {
  //     name: 'Anda',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //       { name: 10, value: '10' },
  //     ],
  //   },
  //   {
  //     name: 'Cabal',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //       { name: 10, value: '10' },
  //     ],
  //   },
  //   {
  //     name: 'Creditel',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //       { name: 10, value: '10' },
  //     ],
  //   },
  //   {
  //     name: 'Créditos Directos',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //       { name: 10, value: '10' },
  //     ],
  //   },
  //   {
  //     name: 'Master',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //       { name: 10, value: '10' },
  //     ],
  //   },
  //   {
  //     name: 'Oca',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //       { name: 10, value: '10' },
  //     ],
  //   },
  //   {
  //     name: 'Pass Card',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //     ],
  //   },

  //   {
  //     name: 'Visa',
  //     cuotas: [
  //       { name: 1, value: '01' },
  //       { name: 2, value: '02' },
  //       { name: 3, value: '03' },
  //       { name: 4, value: '04' },
  //       { name: 5, value: '05' },
  //       { name: 6, value: '06' },
  //       { name: 10, value: '10' },
  //     ],
  //   },
  // ];
  // END Config CCEE

  // END CONFIG

  constructor(private _snackBar: MatSnackBar) {}

  get askCompradorNombre(): boolean {
    return this.comprador.Nombre;
  }

  get askCompradorEmail(): boolean {
    return this.comprador.Email;
  }

  get askCompradorCelular(): boolean {
    return this.comprador.Celular;
  }

  get askCompradorDepartamento(): boolean {
    return this.comprador.Departamento;
  }

  getTalonType(): string {
    return this.talonType;
  }

  getGeopayUrl(): string {
    return this.geopayUrl;
  }

  getTokenName(): string {
    return this.tokenName;
  }

  getManualUrl(): string {
    return this.manualUrl;
  }

  getLogoRifasUrl(): string {
    return this.logoRifasUrl;
  }

  getLogoUrl(): string {
    return this.logoUrl;
  }

  getSellos(): any {
    return this.sellos;
  }

  getMailAddress(): string {
    return this.mailAddress;
  }

  get isDtyt(): boolean {
    return this.configName == 'dtyt';
  }

  get isCcee(): boolean {
    return this.configName == 'ccee';
  }

  getConfigName(): string {
    return this.configName;
  }

  get multi(): boolean {
    return this.talonType == 'multi';
  }

  get single(): boolean {
    return this.talonType == 'single';
  }

  get showAsumirRecargo(): boolean {
    return this.asumirRecargo;
  }

  get showDepositosBancariosTab(): boolean {
    return this.depositosBancariosTab;
  }

  getShowResumen(): boolean {
    return this.showResumen;
  }

  getCantidadTalones(): number {
    return this.cantidadTalones;
  }

  getCostoTalon(): number {
    return this.costoTalon;
  }

  getAskDebitoCredito(): boolean {
    return this.askDebitoCredito;
  }

  getMoneda(): string {
    return this.moneda;
  }

  getLinkUrl(): string {
    return this.linkUrl;
  }

  openSnackBar(text:string) {
    this._snackBar.open(text, undefined, { duration: 3000});
  }

  passwordStrength(txt = '') {
    if (/^(?=.*[A-Z])(?=.*[!@#$&*.])(?=.*[0-9])(?=.*[a-z]).{8,}$/.test(txt)) {
      return true;
    }
    return false;
  }

  validateEmail(mail = '') {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
      return true;
    }
    return false;
  }
}
