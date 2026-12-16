import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CreditCardDirective } from './component/credit-card.directive';
import { BackgroundChangeDirective } from './component/background-change.directive';
import { LowerCaseDirective } from './component/lower-case.directive';
import { PhoneNumberDemoComponent } from './component/phone-number-demo.component';
import { CharacterCounterDemoComponent } from './component/character-counter-demo.component';

@NgModule({
  declarations: [
    AppComponent,
    CreditCardDirective,
    BackgroundChangeDirective,
    LowerCaseDirective
  ],
  imports: [
    BrowserModule,
    PhoneNumberDemoComponent,
    CharacterCounterDemoComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
