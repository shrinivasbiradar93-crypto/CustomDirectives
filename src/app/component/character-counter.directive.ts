import { Directive, EventEmitter, HostBinding, HostListener, Output } from '@angular/core';

export interface CharacterCountStatus {
  count: number;
  remaining: number;
  atLimit: boolean;
}

@Directive({
  selector: 'input[appCharacterCounter], textarea[appCharacterCounter]',
  standalone: true
})
export class CharacterCounterDirective {
  @HostBinding('attr.maxlength') readonly maxLength = 100;

  @Output() characterCountChange = new EventEmitter<CharacterCountStatus>();

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const field = event.target as HTMLInputElement | HTMLTextAreaElement;
    const value = field.value.slice(0, this.maxLength);

    field.value = value;
    const count = value.length;

    this.characterCountChange.emit({
      count,
      remaining: this.maxLength - count,
      atLimit: count === this.maxLength
    });
  }
}
