import { Component } from '@angular/core';

@Component({
  selector: 'app-one-way-binding',
  templateUrl: './one-way-binding.component.html',
  styleUrls: ['./one-way-binding.component.css']
})
export class OneWayBindingComponent {

 imgSrc="https://png.pngtree.com/png-vector/20250501/ourmid/pngtree-ripe-mango-fruit-with-leaf-for-healthy-snack-png-image_16169885.png";
  altString='No Image found';
  imgHeight='200';
  imgWidth='200';
  paraColor='orange';
}
