import { Component, computed, signal } from '@angular/core';
interface Vehicle{
  id:number;
  name:string;
  price:number;
  }
@Component({
  selector: 'app-signaldemo',
  templateUrl: './signaldemo.component.html',
  styleUrls: ['./signaldemo.component.css']
})
export class SignaldemoComponent {
 count=signal(0);
// qtyEffect=effect()=>console.log("latest quantity:",this.quantity())
increment()
{
this.count.update(c=>c+1);
}
decrement()
{
this.count.update(c=>c-1);
}
//computed signals
price=signal(100);
quantity=signal(2);
total=computed(()=>this.price()*this.quantity())

qtyAvailable=signal([1,2,3,4,5]);
selectedVehicale=signal<Vehicle>({id:100,name:"At-AT",price:123.55});
//set a signal
qty=2;
constructor(){console.log(this.quantity())}
onQtySelected(qty:number)
{
this.quantity.set(qty);
}
}
