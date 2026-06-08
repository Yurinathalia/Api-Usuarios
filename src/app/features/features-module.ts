import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserList } from './users/components/user-list/user-list';

@NgModule({
  declarations: [UserList],
  exports: [UserList],
  imports: [CommonModule]
})
export class FeaturesModule {}