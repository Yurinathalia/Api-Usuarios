import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tokens } from './tokens';

describe('Tokens', () => {
  let component: Tokens;
  let fixture: ComponentFixture<Tokens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Tokens]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tokens);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
