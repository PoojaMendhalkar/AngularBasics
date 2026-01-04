import { Component } from '@angular/core';

@Component({
selector: 'app-two-way-binding',
templateUrl: './two-way-binding.component.html',
styleUrls: ['./two-way-binding.component.css']
})
export class TwoWayBindingComponent {
sendNotification()
{
alert("Notification");
}
paracolor:any;
isAdmin=false;
//demoMessage:string;
applyColor()
{
this.paracolor="yellow";
}
btnClicked(message:string,score:number=100)
{
alert(message+score);
}
btnCk(msg:string,event:Event)
{
console.log("button clicked with message:"+msg);
console.log("Event Type:"+event.type)
console.log("Event Target:"+event.target)
}
//demoMessage="welcome to angular";
}