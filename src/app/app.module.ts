import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { SideComponent } from './side/side.component';
import { MainComponent } from './main/main.component';
import { OneWayBindingComponent } from './one-way-binding/one-way-binding.component';
import { TwoWayBindingComponent } from './two-way-binding/two-way-binding.component';
import { PipesExamplesComponent } from './pipes-examples/pipes-examples.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FahrPipe } from './fahr.pipe';
import { StructuralDirectiveComponent } from './structural-directive/structural-directive.component';
import { AttributeDirectiveComponent } from './attribute-directive/attribute-directive.component';
import { HighlightDirective } from './highlight.directive';
import { ParentComponent } from './parent/parent.component';
import { ChildComponent } from './parent/child/child.component';
import { RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoanComponent } from './loan/loan.component';
import { AddloanComponent } from './loan/addloan/addloan.component';
import { EditloanComponent } from './loan/editloan/editloan.component';
import { ProductComponent } from './product/product.component';
import { ProductdetailsComponent } from './product/productdetails/productdetails.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { PaymentModule } from './payment/payment.module';
import { TemplateDrivenFormComponent } from './template-driven-form/template-driven-form.component';
import { ReactiveformsComponent } from './reactiveforms/reactiveforms.component';
import { HooksComponent } from './hooks/hooks.component';
import { CoursesModule } from './courses/courses.module';
import { UserInfoComponent } from './user-info/user-info.component';
import { UserDataService } from './service/user-data.service';
import { RxjsdemoComponent } from './rxjsdemo/rxjsdemo.component';
import { ApidatafetchComponent } from './apidatafetch/apidatafetch.component';
import { HttpClientModule } from '@angular/common/http';
import { SignaldemoComponent } from './signaldemo/signaldemo.component';
//import { ReactiveFormsComponent } from './reactive-forms/reactive-forms.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    SideComponent,
    MainComponent,
    OneWayBindingComponent,
    TwoWayBindingComponent,
    PipesExamplesComponent,
    FahrPipe,
    StructuralDirectiveComponent,
    AttributeDirectiveComponent,
    HighlightDirective,
    ParentComponent,
    ChildComponent,
    HomeComponent,
    LoanComponent,
    AddloanComponent,
    EditloanComponent,
    ProductComponent,
    ProductdetailsComponent,
    PagenotfoundComponent,
    TemplateDrivenFormComponent,
    ReactiveformsComponent,
    HooksComponent,
    UserInfoComponent,
    RxjsdemoComponent,
    ApidatafetchComponent,
    SignaldemoComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    FormsModule,
    RouterModule,
    PaymentModule,
    ReactiveFormsModule,
    CoursesModule,
    HttpClientModule
  ],
  providers: [UserDataService],
  bootstrap: [AppComponent]
})
export class AppModule { }
