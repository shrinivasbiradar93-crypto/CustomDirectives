import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appBackgroundChange]'
})
export class BackgroundChangeDirective {

  constructor() { }

  @HostListener('mouseenter' , ['$event'])

  overMouse(eve :Event){
    (eve.target as HTMLParagraphElement)
    .style.backgroundColor='orange'
  }

  @HostListener ('mouseout', ['$event'])

  outMouse(eve : Event){
    (eve.target as HTMLParagraphElement)
    .style.background='red'
    
  }

}
