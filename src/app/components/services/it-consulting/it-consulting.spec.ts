import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItConsulting } from './it-consulting';

describe('ItConsulting', () => {
  let component: ItConsulting;
  let fixture: ComponentFixture<ItConsulting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItConsulting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItConsulting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
