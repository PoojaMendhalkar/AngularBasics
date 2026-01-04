import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent {
   message="hello from parent"
   varToRec!:string;
   recieveMessage(messageRec:string)
   {
    this.varToRec=messageRec;
   }
   //! indicates that value will assigned later
   number1!:number;
   number2!:number;
   collectResult!:number;
   getResult(event:any)
   {
    this.collectResult=event;
   }

}
