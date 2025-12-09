import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SideOption } from './side-option';

describe('SideOption', () => {
  let component: SideOption;
  let fixture: ComponentFixture<SideOption>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideOption]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SideOption);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
