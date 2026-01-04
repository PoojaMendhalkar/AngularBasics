import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggerService {

  constructor() { }

  logMessage(newUser:{id:any,name:any,age:any})
  {
    console.log("user added successfully ",newUser)
  }
}
