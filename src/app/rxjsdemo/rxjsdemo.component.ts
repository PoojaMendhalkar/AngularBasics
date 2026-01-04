import { Component } from '@angular/core';
import { filter, from, interval, map, Observable, of } from 'rxjs';

@Component({
  selector: 'app-rxjsdemo',
  templateUrl: './rxjsdemo.component.html',
  styleUrls: ['./rxjsdemo.component.css']
})
export class RxjsdemoComponent {
  a1=[1,2,3,4];
  a2=[81,82,83];
  observable1=of(this.a1,this.a2);
  observable2=from(this.a1);
  display()
  {
    console.log(this.observable1);
    //console.log(this.observable2);
  }
  //To extract data from subscriber
  extract()
  {
    this.observable1.subscribe((data)=>{
    console.log(data)},(err)=>{console.log(err)});
    
    this.observable2.subscribe((data)=>{
    console.log(data)},(err)=>{console.log(err)})
  }
  //find square of all num in observabl2
  SqaueredObservable=this.observable2.pipe(map((obs)=>{return obs*obs;}))
  displaySquaredObservable()
  {
  this.SqaueredObservable.subscribe((data)=>{console.log(data)})
  }
  number$=from([1,2,3,4,5,6,7,8,9,10]);
  even$=this.number$.pipe(filter((n)=>{
    return n%2==0;
  }))
  displayEvenObservable(){
    this.even$.subscribe((data)=>{console.log(data)})
  }
  //square the set of num and print the values that are gtreater than 40
  marks$=from([3,6,1,9,2,7]);
  result$=this.marks$.pipe(map((data)=>{return data*data;}),
  filter((data)=>{return data>40;})
  )
  displayResult(){
    this.result$.subscribe((data)=>{console.log(data)})
  }
  count$=interval(1000);
  time=0;
  id:any;
  start()
  {
  this.id =this.count$.subscribe((c)=>{this.time=c},(err)=>{console.log(err)})
  }
  stop()
  {
  this.id.unsubscribe();
  }
  //observable-view using async pipe
  no$!:Observable<any>;
  ngOnInit() {
  this.no$=of([1,2,3,4,5,6]);
  }
  //obervable-view using json pipe
  student={id:1,name:"ayesha"};
}
