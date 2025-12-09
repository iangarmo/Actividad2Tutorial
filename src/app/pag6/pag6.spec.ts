import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pag6 } from './pag6';

describe('Pag6', () => {
  let component: Pag6;
  let fixture: ComponentFixture<Pag6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pag6]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pag6);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
