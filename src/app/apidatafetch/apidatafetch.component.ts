import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-apidatafetch',
  templateUrl: './apidatafetch.component.html',
  styleUrls: ['./apidatafetch.component.css']
})
export class ApidatafetchComponent {
  constructor(private hc:HttpClient){}
  users:any=[];
  usersp:any=[];
  getAllUser()
  {
  this.hc.get('https://api.github.com/users').subscribe((data)=>{
  this.users=data;console.log(this.users)
  },(err)=>{console.log("something wrong",err)});
  //console.log(this.users);
  }

  getAllUserP()
  {
  this.hc.get('https://api.github.com/users').toPromise()
  .then((data)=>{this.usersp=data;})
  .catch((err)=>{console.log("something went wrong")})
  }
}
