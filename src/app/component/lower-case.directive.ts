import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appLowerCase]'
})
export class LowerCaseDirective {

  constructor(private elementRef: ElementRef) { }
  @HostListener('input')

  onInput() {

    const value = this.elementRef.nativeElement.value;

    this.elementRef.nativeElement.value = value.toLowerCase()

  }

}
