import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectMenu } from './sect-menu';

describe('SectMenu', () => {
  let component: SectMenu;
  let fixture: ComponentFixture<SectMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
