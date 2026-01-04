import { Injectable } from '@angular/core';
import { LoggerService } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class UserDataService {

  constructor(private loggerservice:LoggerService) { }

  users=[
    {id:1,name:'Pooja',age:24},
    {id:2,name:'Pooja2',age:24},
    {id:3,name:'Pooja3',age:24},
    {id:4,name:'Pooja4',age:24},
    {id:5,name:'Pooja5',age:24}
  ]
  
  pushUsers(newUser:{id:any,name:any,age:any})
  {
    this.users.push(newUser);
    this.loggerservice.logMessage(newUser);
  }
}
