import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EnrollService {

  constructor() { }

  onEnrollCommon(title:any)
  {
  alert("The "+title+" course enrolled successfuly");
  }
}
