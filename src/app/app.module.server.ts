import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';
import { AppModule } from './app-module';
import { App } from './app';
import { USER_PORT } from './shared/tokens/tokens';
import { UserService } from './features/users/services/services';

@NgModule({
  imports: [AppModule, ServerModule],
  providers: [{ provide: USER_PORT, useClass: UserService }],
  bootstrap: [App]
})
export class AppServerModule {}