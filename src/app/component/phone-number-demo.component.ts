import { Component } from '@angular/core';
import { PhoneNumberDirective, PhoneNumberStatus } from './phone-number.directive';

@Component({
  selector: 'app-phone-number-demo',
  templateUrl: './phone-number-demo.component.html',
  styleUrls: ['./phone-number-demo.component.scss'],
  standalone: true,
  imports: [PhoneNumberDirective]
})
export class PhoneNumberDemoComponent {
  countryCode = '+91';

  status: PhoneNumberStatus = {
    value: '',
    digitCount: 0,
    valid: false
  };
  hasEdited = false;

  onCountryCodeChange(event: Event): void {
    this.countryCode = (event.target as HTMLSelectElement).value;
  }

  onStatusChange(status: PhoneNumberStatus): void {
    this.status = status;
    this.hasEdited = true;
  }

  get statusText(): string {
    if (!this.hasEdited) {
      return 'Enter a 10-digit phone number';
    }

    return this.status.valid ? 'Valid Number' : 'Invalid Number';
  }

  get helpText(): string {
    if (!this.hasEdited) {
      return 'Use digits 0–9 only. The number must contain exactly 10 digits.';
    }

    if (this.status.valid) {
      return 'This phone number contains exactly 10 digits.';
    }

    if (this.status.digitCount === 0) {
      return 'Only digits 0–9 are allowed. Enter exactly 10 digits.';
    }

    const remaining = 10 - this.status.digitCount;
    return `Enter ${remaining} more digit${remaining === 1 ? '' : 's'} to complete the number.`;
  }
}
