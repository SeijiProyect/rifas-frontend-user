import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatMenuModule } from '@angular/material/menu';
import { MatRadioModule } from '@angular/material/radio';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ClipboardModule } from '@angular/cdk/clipboard';

import { HeaderPublicComponent } from './header-public/header-public.component';
import { HeaderComponent } from './header/header.component';
import { HeaderAuthComponent } from './header-auth/header-auth.component';
import { FooterComponent } from './footer/footer.component';

@NgModule({
  declarations: [HeaderPublicComponent, HeaderComponent, HeaderAuthComponent, FooterComponent],
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatIconModule,
    MatDividerModule,
    MatMenuModule,
    MatRadioModule,
    MatTabsModule,
    MatSnackBarModule,
    ClipboardModule,
    RouterModule,
  ],
  exports: [
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatIconModule,
    MatDividerModule,
    MatMenuModule,
    MatRadioModule,
    MatTabsModule,
    MatSnackBarModule,
    ClipboardModule,
    HeaderPublicComponent,
    HeaderComponent,
    HeaderAuthComponent,
    FooterComponent
  ],
  providers: [],
})
export class SharedModule {}
