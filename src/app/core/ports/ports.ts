import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/models';

export interface Ports {

  getUsers(): Observable<User[]>;

}
