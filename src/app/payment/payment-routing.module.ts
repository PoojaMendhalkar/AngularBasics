import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentComponent } from './payment.component';
import { SuccessComponent } from './success/success.component';
import { FailureComponent } from './failure/failure.component';

const routes: Routes = [{ path: '', component: PaymentComponent },
  {path:'success',component:SuccessComponent},
  {path:'failure',component:FailureComponent},
  {path:'payments', loadChildren:()=>import('./payment.module').then(m=>m.PaymentModule)}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentRoutingModule { }
