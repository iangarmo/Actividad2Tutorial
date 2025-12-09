import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pag4 } from './pag4';

describe('Pag4', () => {
  let component: Pag4;
  let fixture: ComponentFixture<Pag4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pag4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pag4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
