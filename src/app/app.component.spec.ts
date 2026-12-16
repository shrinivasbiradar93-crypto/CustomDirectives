import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { PhoneNumberDemoComponent } from './component/phone-number-demo.component';
import { CharacterCounterDemoComponent } from './component/character-counter-demo.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        AppComponent
      ],
      imports: [
        PhoneNumberDemoComponent,
        CharacterCounterDemoComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'CustomDirectives'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('CustomDirectives');
  });

  it('should render the phone number validator and character counter', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-phone-number-demo')).toBeTruthy();
    expect(compiled.querySelector('app-character-counter-demo')).toBeTruthy();
  });
});
