import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiveCricketScore } from './live-cricket-score';

describe('LiveCricketScore', () => {
  let component: LiveCricketScore;
  let fixture: ComponentFixture<LiveCricketScore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveCricketScore],
    }).compileComponents();

    fixture = TestBed.createComponent(LiveCricketScore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
