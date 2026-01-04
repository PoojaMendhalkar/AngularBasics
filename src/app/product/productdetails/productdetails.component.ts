import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productdetails',
  templateUrl: './productdetails.component.html',
  styleUrls: ['./productdetails.component.css']
})
export class ProductdetailsComponent {
  productId:any;
  productName:any;
  productPrice:any;
  productCompany:any;
  productType:any;
  constructor(private activatedroute:ActivatedRoute){
    this.activatedroute.params.subscribe(p=>
      { console.log(p);
        console.log(p['pid']);
        this.productId=p['pid'];
        this.productName=p['pName'];
        this.productPrice=p['pPrice'];
    })
    this.activatedroute.queryParams.subscribe(q=>{
      this.productCompany=q['pCompany'];
      this.productType=q['pType'];
    })
  }
}
