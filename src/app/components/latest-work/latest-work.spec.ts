import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestWork } from './latest-work';

describe('LatestWork', () => {
  let component: LatestWork;
  let fixture: ComponentFixture<LatestWork>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatestWork],
    }).compileComponents();

    fixture = TestBed.createComponent(LatestWork);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
