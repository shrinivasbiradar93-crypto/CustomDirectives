import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective {

  constructor() { }

  @HostListener('input', ['$event'])

  onClick(eve:Event){

    let control = eve.target as HTMLInputElement
    let value = control.value.replace(/[^0-9]/g,"")

    value = value.substring(0,16)
    let number : string[] = [];
    for(let i=0; i < value.length; i += 4){
      number.push(value.substring(i, i+4))
    }
    control.value = number.join(" ")
  }

}
