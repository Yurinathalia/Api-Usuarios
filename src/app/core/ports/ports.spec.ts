import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ports } from './ports';

describe('Ports', () => {
  let component: Ports;
  let fixture: ComponentFixture<Ports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Ports]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ports);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
