import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {
//we will have to get the reference of the element on which this directive is applied
//Host Listener decorator is used to define the event that when occurs on the element,associated method will get called
constructor(private el:ElementRef) {
this.el.nativeElement.style.backgroundColor='yellow';
this.el.nativeElement.style.color='red';
}
@HostListener('mouseover')
onMouseOver(){
this.el.nativeElement.style.backgroundColor='red';
this.el.nativeElement.style.color='yellow';
}
@HostListener('mouseout')
onMouseOut(){
this.el.nativeElement.style.backgroundColor='yellow';
this.el.nativeElement.style.color='red';
}

}