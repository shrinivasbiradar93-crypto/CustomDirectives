import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  CharacterCountStatus,
  CharacterCounterDirective
} from './character-counter.directive';

@Component({
  template: '<textarea appCharacterCounter (characterCountChange)="status = $event"></textarea>'
})
class TestHostComponent {
  status: CharacterCountStatus | null = null;
}

describe('CharacterCounterDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let textarea: HTMLTextAreaElement;
  let host: TestHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestHostComponent],
      imports: [CharacterCounterDirective]
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    textarea = fixture.nativeElement.querySelector('textarea');
  });

  it('updates the count and remaining characters while typing', () => {
    textarea.value = 'hello';
    textarea.dispatchEvent(new Event('input'));

    expect(host.status?.count).toBe(5);
    expect(host.status?.remaining).toBe(95);
    expect(host.status?.atLimit).toBeFalse();
  });

  it('marks the field red at 100 characters and stops additional input', () => {
    textarea.value = 'a'.repeat(101);
    textarea.dispatchEvent(new Event('input'));

    expect(textarea.value.length).toBe(100);
    expect(host.status?.count).toBe(100);
    expect(host.status?.remaining).toBe(0);
    expect(host.status?.atLimit).toBeTrue();
  });
});
