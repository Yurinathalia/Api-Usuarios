import { InjectionToken } from '@angular/core';
import { Ports } from '../../core/ports/ports';

export const USER_PORT = new InjectionToken<Ports>('UserPort');