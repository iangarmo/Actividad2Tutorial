import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContHomePage } from './cont-home-page';

describe('ContHomePage', () => {
  let component: ContHomePage;
  let fixture: ComponentFixture<ContHomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContHomePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContHomePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
