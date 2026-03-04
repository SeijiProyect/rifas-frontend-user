import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from '../guards/auth.guard';
import { DefaultComponent } from './default/default.component';
import { RifasPagoListComponent } from './rifas/rifas-pago-list/rifas-pago-list.component';
import { RifasListComponent } from './rifas/rifas-list/rifas-list.component';
import { TransferComponent } from './rifas/transfer/transfer.component';
import { DepositosListComponent } from './depositos/depositos-list/depositos-list.component';
import { PagoContadoComponent } from './rifas/pago-contado/pago-contado.component';
import { PagoPersonalComponent } from './rifas/pago-personal/pago-personal.component';
import { PagoOnlineComponent } from './pago-online/pago-online.component';
import { PaymentErrorComponent } from './pago-resultados/payment-error/payment-error.component';
import { PaymentSuccessComponent } from './pago-resultados/payment-success/payment-success.component';
import { ChangePasswordComponent } from './password/change-password/change-password.component';


const routes: Routes = [
  {
    path: 'pago/:token',
    component: PagoOnlineComponent,
  },
  {
    path: 'reset/:token',
    component: ChangePasswordComponent,
  },
  {
    path: 'success',
    component: PaymentSuccessComponent,
  },
  {
    path: 'error',
    component: PaymentErrorComponent,
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      {
        path: '',
        component: DefaultComponent,
      },
      {
        path: 'rifas',
        children: [
          { path: '', component: RifasPagoListComponent },
          { path: 'list', component: RifasListComponent },
          { path: 'transfer', component: TransferComponent },
          { path: '**', redirectTo: '' },
        ],
      },
      {
        path: 'depositos',
        children: [
          { path: '', component: DepositosListComponent },
          { path: '**', redirectTo: '' },
        ],
      },
      {
        path: 'contado',
        children: [
          { path: '', component: PagoContadoComponent },
          { path: '**', redirectTo: '' },
        ],
      },
      {
        path: 'pago-personal',
        children: [
          { path: '', component: PagoPersonalComponent },
          { path: '**', redirectTo: '' },
        ],
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
