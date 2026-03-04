import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SharedModule } from '../shared/shared.module';
import { RouterModule } from '@angular/router';
import { DefaultComponent } from './default/default.component';
import { InternaPasajeroResumenViajeComponent } from './resumen-viaje/resumen-viaje.component';
import { RifasPagoListComponent } from './rifas/rifas-pago-list/rifas-pago-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RifasListComponent } from './rifas/rifas-list/rifas-list.component';
import { TransferComponent } from './rifas/transfer/transfer.component';
import { DepositosListComponent } from './depositos/depositos-list/depositos-list.component';
import { PagoContadoComponent } from './rifas/pago-contado/pago-contado.component';
import { PagoPersonalComponent } from './rifas/pago-personal/pago-personal.component';
import { PagoOnlineComponent } from './pago-online/pago-online.component';
import { ChangePasswordComponent } from './password/change-password/change-password.component';
import { PaymentErrorComponent } from './pago-resultados/payment-error/payment-error.component';
import { PaymentSuccessComponent } from './pago-resultados/payment-success/payment-success.component';
import { HttpClientModule } from '@angular/common/http';
import { RecaptchaModule } from 'angular-google-recaptcha';



@NgModule({
  declarations: [
    DashboardComponent,
    DefaultComponent,
    InternaPasajeroResumenViajeComponent,
    RifasPagoListComponent,
    RifasListComponent,
    TransferComponent,
    DepositosListComponent,
    PagoContadoComponent,
    PagoPersonalComponent,
    PagoOnlineComponent,
    ChangePasswordComponent,
    PaymentErrorComponent,
    PaymentSuccessComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RecaptchaModule.forRoot({
      siteKey: '6LdS-MgZAAAAAMRN98PdIODHP27BJGiRHqRAgVga',
    }),
  ],
})
export class PagesModule {}
