import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiButtons } from './api-buttons';

describe('ApiButtons', () => {
  let component: ApiButtons;
  let fixture: ComponentFixture<ApiButtons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ApiButtons],
    }).compileComponents();

    fixture = TestBed.createComponent(ApiButtons);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
