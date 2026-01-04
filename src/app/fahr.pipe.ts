import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fahr'
})
export class FahrPipe implements PipeTransform {

  transform(celsius: any) : any {
    celsius=(celsius*9/5)+32;
    return celsius;
  }
}
