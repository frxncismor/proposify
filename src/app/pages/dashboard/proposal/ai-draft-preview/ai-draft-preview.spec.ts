import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiDraftPreview } from './ai-draft-preview';

describe('AiDraftPreview', () => {
  let component: AiDraftPreview;
  let fixture: ComponentFixture<AiDraftPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiDraftPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(AiDraftPreview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
