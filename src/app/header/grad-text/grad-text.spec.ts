import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GradText } from './grad-text';

describe('GradText', () => {
  let component: GradText;
  let fixture: ComponentFixture<GradText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GradText]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GradText);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
