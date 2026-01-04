import { Component } from '@angular/core';

@Component({
selector: 'app-demo',
templateUrl: './app.component.html',
styleUrls: ['./app.component.css']
})
export class AppComponent {
title = 'angularbasics';
num=5;
isMarried=false;
even=[2,4,6,8];
student={id:1,name:"jimmy"};
//default value for the variable
fruit:string="";
marks:number=0;
isAdmin:boolean=false;
odd:number[]=[];
employee={};
employee1:object={}
avg:number=0.0;
vegetables:any;
}