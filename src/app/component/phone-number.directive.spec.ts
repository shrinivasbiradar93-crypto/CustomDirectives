import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhoneNumberDirective, PhoneNumberStatus } from './phone-number.directive';

@Component({
  template: '<input appPhoneNumber (phoneNumberStatusChange)="status = $event">'
})
class TestHostComponent {
  status: PhoneNumberStatus | null = null;
}

describe('PhoneNumberDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let input: HTMLInputElement;
  let host: TestHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestHostComponent],
      imports: [PhoneNumberDirective]
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  it('removes non-numeric characters while typing', () => {
    input.value = '12ab34';
    input.dispatchEvent(new Event('input'));

    expect(input.value).toBe('1234');
    expect(host.status?.valid).toBeFalse();
    expect(host.status?.digitCount).toBe(4);
  });

  it('marks exactly ten digits as valid', () => {
    input.value = '1234567890';
    input.dispatchEvent(new Event('input'));

    expect(host.status?.valid).toBeTrue();
  });

  it('limits the value to ten digits', () => {
    input.value = '123456789012';
    input.dispatchEvent(new Event('input'));

    expect(input.value).toBe('1234567890');
    expect(host.status?.valid).toBeTrue();
  });
});
