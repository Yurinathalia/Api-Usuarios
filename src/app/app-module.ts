import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { App } from './app';
import { FeaturesModule } from './features/features-module';
import { USER_PORT } from './shared/tokens/tokens';
import { UserService } from './features/users/services/services';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule,
    HttpClientModule,
    FeaturesModule
  ],
  providers: [
    { provide: USER_PORT, useClass: UserService }
  ],
  bootstrap: [App]
})
export class AppModule {}