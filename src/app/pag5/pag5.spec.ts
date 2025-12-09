import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pag5 } from './pag5';

describe('Pag5', () => {
  let component: Pag5;
  let fixture: ComponentFixture<Pag5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pag5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pag5);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
