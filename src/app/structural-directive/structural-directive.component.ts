import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directive',
  templateUrl: './structural-directive.component.html',
  styleUrls: ['./structural-directive.component.css']
})
export class StructuralDirectiveComponent {
 age=0;
 num1="";
 num2="";
 isAdmin=true;

 numbers=[12,35,78,99,10,39]
names=["lisha","Rishant","joy","devi"];
employees=[
          {eid:1,ename:"gita",eage:40},
          {eid:2,ename:"sita",eage:41},
          {eid:3,ename:"suresh",eage:44},
          {eid:4,ename:"dinesh",eage:45},
          {eid:5,ename:"dynanesh",eage:46},
          ]
dayValue?:number;          
}
