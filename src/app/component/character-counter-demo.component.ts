import { Component } from '@angular/core';
import {
  CharacterCountStatus,
  CharacterCounterDirective
} from './character-counter.directive';

@Component({
  selector: 'app-character-counter-demo',
  templateUrl: './character-counter-demo.component.html',
  styleUrls: ['./character-counter-demo.component.scss'],
  standalone: true,
  imports: [CharacterCounterDirective]
})
export class CharacterCounterDemoComponent {
  status: CharacterCountStatus = {
    count: 0,
    remaining: 100,
    atLimit: false
  };

  onCharacterCountChange(status: CharacterCountStatus): void {
    this.status = status;
  }

  get validationMessage(): string {
    return this.status.atLimit
      ? 'You have reached the 100-character limit.'
      : `${this.status.remaining} characters remaining.`;
  }
}
