import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItDevelopment } from './it-development';

describe('ItDevelopment', () => {
  let component: ItDevelopment;
  let fixture: ComponentFixture<ItDevelopment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItDevelopment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItDevelopment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
