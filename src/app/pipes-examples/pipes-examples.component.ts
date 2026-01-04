import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes-examples',
  templateUrl: './pipes-examples.component.html',
  styleUrls: ['./pipes-examples.component.css']
})
export class PipesExamplesComponent {

  sname="Ramesh";
  lname="Kadam";
  password="5363564";
  dob=new Date('03-04-2011');
  amount=125;
  totalPer=45.98887;
  obj={
    id:1,name:'Pooja',email:'pooja@gmail.com'
  }
  celsius="";
}
