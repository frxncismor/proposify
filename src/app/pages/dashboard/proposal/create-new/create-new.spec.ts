import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateNew } from './create-new';

describe('CreateNew', () => {
  let component: CreateNew;
  let fixture: ComponentFixture<CreateNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateNew],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateNew);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
