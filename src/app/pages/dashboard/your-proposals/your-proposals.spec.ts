import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YourProposals } from './your-proposals';

describe('YourProposals', () => {
  let component: YourProposals;
  let fixture: ComponentFixture<YourProposals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YourProposals],
    }).compileComponents();

    fixture = TestBed.createComponent(YourProposals);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
