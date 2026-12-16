import { Directive, EventEmitter, HostListener, Output } from '@angular/core';

export interface PhoneNumberStatus {
  value: string;
  digitCount: number;
  valid: boolean;
}

@Directive({
  selector: 'input[appPhoneNumber]',
  standalone: true
})
export class PhoneNumberDirective {
  @Output() phoneNumberStatusChange = new EventEmitter<PhoneNumberStatus>();

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/[^0-9]/g, '').slice(0, 10);

    input.value = value;
    this.phoneNumberStatusChange.emit({
      value,
      digitCount: value.length,
      valid: value.length === 10
    });
  }
}
