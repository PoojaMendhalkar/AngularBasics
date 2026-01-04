import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StructuralDirectiveComponent } from './structural-directive/structural-directive.component';
import { OneWayBindingComponent } from './one-way-binding/one-way-binding.component';
import { TwoWayBindingComponent } from './two-way-binding/two-way-binding.component';
import { PipesExamplesComponent } from './pipes-examples/pipes-examples.component';
import { AddloanComponent } from './loan/addloan/addloan.component';
import { LoanComponent } from './loan/loan.component';
import { EditloanComponent } from './loan/editloan/editloan.component';
import { ProductComponent } from './product/product.component';
import { ProductdetailsComponent } from './product/productdetails/productdetails.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { HomeComponent } from './home/home.component';
import { TemplateDrivenFormComponent } from './template-driven-form/template-driven-form.component';
import { ReactiveformsComponent } from './reactiveforms/reactiveforms.component';
import { HooksComponent } from './hooks/hooks.component';
import { CourseDipslayComponent } from './courses/course-dipslay/course-dipslay.component';
import { UserInfoComponent } from './user-info/user-info.component';
import { RxjsdemoComponent } from './rxjsdemo/rxjsdemo.component';
import { ApidatafetchComponent } from './apidatafetch/apidatafetch.component';
import { SignaldemoComponent } from './signaldemo/signaldemo.component';
//import { ReactiveFormsComponent } from './reactive-forms/reactive-forms.component';

const routes: Routes = [
{path:'',component:HomeComponent}, 
{path:'directiveExample',component:StructuralDirectiveComponent},
{path:'onewaybinding',component:OneWayBindingComponent},
{path:'twowaybinding',component:TwoWayBindingComponent},
{path:'pipeExamples',component:PipesExamplesComponent},
{path:'loan',
  children:[
    {path:'',component:LoanComponent},
    {path:'addloan',component:AddloanComponent},
    {path:'editloan',component:EditloanComponent}
  ]
},
{path:'product',
  children:[
    {path:'',component:ProductComponent},
    {path:':pid/:pName/:pPrice',component:ProductdetailsComponent}
  ]
  },
{ path: 'payment', loadChildren: () => import('./payment/payment.module').then(m => m.PaymentModule) },
{path:'tdf',component:TemplateDrivenFormComponent},
{path:'rf',component:ReactiveformsComponent},
{path:'hooks',component:HooksComponent},
{path:'course-display',component:CourseDipslayComponent},
{path:'user-info',component:UserInfoComponent},
{path:'rxjsdemo',component:RxjsdemoComponent},
{path:'apidatafetch',component:ApidatafetchComponent},
{path:'signaldemo',component:SignaldemoComponent},
{path:'**', component:PagenotfoundComponent}
];

@NgModule({
imports: [RouterModule.forRoot(routes)],
exports: [RouterModule]
})
export class AppRoutingModule { }