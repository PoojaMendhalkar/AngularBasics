import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentRoutingModule } from './payment-routing.module';
import { PaymentComponent } from './payment.component';
import { SuccessComponent } from './success/success.component';
import { FailureComponent } from './failure/failure.component';


@NgModule({
  declarations: [
    PaymentComponent,
    SuccessComponent,
    FailureComponent
  ],
  imports: [
    CommonModule,
    PaymentRoutingModule
  ],
  exports:[
    PaymentComponent,
    SuccessComponent,
    FailureComponent
  ]
})
export class PaymentModule { }
