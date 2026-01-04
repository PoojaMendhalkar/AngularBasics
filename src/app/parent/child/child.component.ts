import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent implements OnChanges,OnInit {
  /*Input() decorator is applied to the variable which wiil get the value from parent compoent */
  @Input()
  inputMessage!:string;
  outputMessage="hello from child"
  @Output()
  myeventEmitter=new EventEmitter<string>();
  sendMessage()
  {
    this.myeventEmitter.emit(this.outputMessage)
  }
  @Input()
  num1!:number;
  @Input()
  num2!:number;
  result=0;
  ngOnChanges(changes: SimpleChanges): void {
      this.result=this.num1+this.num2;
  }
  ngOnInit(): void {
      console.log("ngonit called")
      this.result=0;
  }
  @Output()
  resultEmitter=new EventEmitter<number>();
  sendResult(){
    this.resultEmitter.emit(this.result)
  }
}
