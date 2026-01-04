import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactiveforms',
  templateUrl: './reactiveforms.component.html',
  styleUrls: ['./reactiveforms.component.css']
})

export class ReactiveformsComponent implements OnInit{
addLoanTypeForm!:FormGroup
ngOnInit(){
this.addLoanTypeForm=new FormGroup({
'lname':new FormControl('',[Validators.required]),
'ldesc':new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(10)])
})
this.addLoanTypeForm.valueChanges.subscribe((data)=>{console.log(data)})

}
getLoanDetails()
{
console.log(this.addLoanTypeForm.value);
}
loadLoanDetails()
{
//set Value
//this.addLoanTypeForm.setValue({lname:'personal loan',ldesc:'Renovating loan'})
//patchValu-set optional values
this.addLoanTypeForm.patchValue({lname:'Educational Loan'})
}
get namectrl():FormControl{
return this.addLoanTypeForm.get('lname') as FormControl;
}
get decctrl():FormControl
{
return this.addLoanTypeForm.get('ldesc') as FormControl;
}
}
