import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-driven-form',
  templateUrl: './template-driven-form.component.html',
  styleUrls: ['./template-driven-form.component.css']
})
export class TemplateDrivenFormComponent {

  custname:any;
  custType:any;
  terms:any;
  discription:any;
  customerDetails={custname:'',custType:'',terms:'',discription:''};
  customerArray:any=[];
  add(addCustomerForm:NgForm)
  {
    // console.log(addCustomerForm.value);
    // console.log(addCustomerForm.value.custname);
    // this.customerDetails.custname=addCustomerForm.value.custname;
    // this.customerDetails.custType=addCustomerForm.value.custType;
    // this.customerDetails.terms=addCustomerForm.value.terms;
    // this.customerDetails.discription=addCustomerForm.value.discription;
    this.customerArray.push(addCustomerForm.value);
  }
  loadData(addCustomerForm:NgForm)
  {
      addCustomerForm.setValue({
      custname:"sample",
      custType:"Premium",
      terms:true,
      discription:'123'
      })
  }
}
