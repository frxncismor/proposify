import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingAndSubscription } from './billing-and-subscription';

describe('BillingAndSubscription', () => {
  let component: BillingAndSubscription;
  let fixture: ComponentFixture<BillingAndSubscription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillingAndSubscription],
    }).compileComponents();

    fixture = TestBed.createComponent(BillingAndSubscription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
