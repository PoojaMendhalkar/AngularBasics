import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApidatafetchComponent } from './apidatafetch.component';

describe('ApidatafetchComponent', () => {
  let component: ApidatafetchComponent;
  let fixture: ComponentFixture<ApidatafetchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApidatafetchComponent]
    });
    fixture = TestBed.createComponent(ApidatafetchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
